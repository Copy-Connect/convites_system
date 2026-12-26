import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

type Point = { latitude: number; longitude: number };
type Address = { zipCode: string; street: string; addressNumber: string; city: string; stateCode: string };

type Place = { lat: string; lon: string; address?: { house_number?: string }; geojson?: { type: string; coordinates: unknown } };

const REQUEST_TIMEOUT_MS = 5_000;
const RETRY_AFTER_MS = 24 * 60 * 60 * 1000;
// Limite de uso do serviço: uma consulta por segundo.
const MAP_INTERVAL_MS = 1_100;
const MAX_DISTANCE_TO_STREET_M = 300;
const METERS_PER_DEGREE = 111_320;
const USER_AGENT = 'convites-web/1.0';

/**
 * Encontra o ponto do endereço, porque o Street View só abre com latitude e longitude.
 * O resultado fica guardado: cada endereço é consultado uma vez. Só o endereço sai daqui, sem nome nem data da festa.
 */
@Injectable()
export class LocationService {
  private readonly logger = new Logger(LocationService.name);
  private readonly searches = new Map<string, Promise<Point | null>>();

  constructor(private readonly prisma: PrismaService) {}

  async find(where: Prisma.OrderWhereInput): Promise<{ location: Point | null }> {
    const order = await this.prisma.order.findFirst({
      where,
      select: {
        id: true,
        latitude: true,
        longitude: true,
        locatedAt: true,
        zipCode: true,
        street: true,
        addressNumber: true,
        city: true,
        stateCode: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Convite não encontrado');
    }
    if (order.latitude !== null && order.longitude !== null) {
      return { location: { latitude: order.latitude, longitude: order.longitude } };
    }
    if (!order.street || (order.locatedAt && Date.now() - order.locatedAt.getTime() < RETRY_AFTER_MS)) {
      return { location: null };
    }

    // Vários convidados abrindo juntos esperam a mesma busca.
    let search = this.searches.get(order.id);
    if (!search) {
      search = this.searchAndSave(order.id, order).finally(() => this.searches.delete(order.id));
      this.searches.set(order.id, search);
    }

    return { location: await search };
  }

  private async searchAndSave(id: string, address: Address) {
    const point = await this.search(address);
    // updatedAt continua igual: o cliente não mudou nada no convite.
    await this.prisma.$executeRaw`UPDATE \`Order\` SET latitude = ${point?.latitude ?? null}, longitude = ${point?.longitude ?? null}, locatedAt = ${new Date()} WHERE id = ${id}`;
    return point;
  }

  /** O Google só mostra a rua se o ponto estiver sobre ela: um ponto no meio do quarteirão abre uma tela preta. */
  private async search(address: Address): Promise<Point | null> {
    const lines = (await this.searchMap(address, address.street)).flatMap((place) => toLines(place.geojson));
    await pause(MAP_INTERVAL_MS);
    const [house] = (await this.searchMap(address, `${address.addressNumber} ${address.street}`)).filter(
      (place) => place.address?.house_number,
    );
    const target = house ? toPoint(house.lat, house.lon) : await this.searchZipCode(address.zipCode);

    if (!target) {
      // Só se sabe a rua: usa o meio do primeiro trecho.
      return lines[0]?.[Math.floor(lines[0].length / 2)] ?? null;
    }

    const onStreet = findNearest(lines, target);
    if (onStreet && distanceInMeters(onStreet, target) < MAX_DISTANCE_TO_STREET_M) {
      return onStreet;
    }

    // Sem a rua no mapa, só o número exato é confiável; nos outros casos o convite abre o Google Maps.
    return house ? target : null;
  }

  private async searchMap({ city, stateCode }: Address, street: string): Promise<Place[]> {
    const params = new URLSearchParams({
      format: 'jsonv2',
      addressdetails: '1',
      polygon_geojson: '1',
      // A rua vem em pedaços; sem isto, o serviço esconde alguns e o ponto cai longe do endereço.
      dedupe: '0',
      limit: '40',
      countrycodes: 'br',
      street,
      city,
      state: stateCode,
    });
    return (await this.request<Place[]>(`https://nominatim.openstreetmap.org/search?${params}`)) ?? [];
  }

  private async searchZipCode(zipCode: string): Promise<Point | null> {
    // O CEP único de cidade (final 000) não aponta a rua.
    if (zipCode.endsWith('000')) {
      return null;
    }

    const zip = await this.request<{ lat?: string; lng?: string }>(
      `https://cep.awesomeapi.com.br/json/${encodeURIComponent(zipCode)}`,
    );
    return zip && toPoint(zip.lat, zip.lng);
  }

  private async request<T>(url: string): Promise<T | null> {
    try {
      const response = await fetch(url, {
        headers: { Accept: 'application/json', 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      return response.ok ? ((await response.json()) as T) : null;
    } catch (error) {
      this.logger.warn(`Busca do ponto no mapa falhou: ${(error as Error).message}`);
      return null;
    }
  }
}

/** Descarta respostas vazias ou fora do Brasil. */
function toPoint(rawLatitude?: string, rawLongitude?: string): Point | null {
  const latitude = Number.parseFloat(rawLatitude ?? '');
  const longitude = Number.parseFloat(rawLongitude ?? '');
  const inBrazil = latitude > -34 && latitude < 6 && longitude > -74 && longitude < -28;
  return inBrazil ? { latitude, longitude } : null;
}

function pause(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function toLines(geojson: Place['geojson']): Point[][] {
  if (geojson?.type !== 'LineString') {
    return [];
  }

  return [(geojson.coordinates as Array<[number, number]>).map(([longitude, latitude]) => ({ latitude, longitude }))];
}

function distanceInMeters(a: Point, b: Point) {
  const { x, y } = toMeters(a, b);
  return Math.hypot(x, y);
}

/** Posição em metros em relação à origem; em distâncias de bairro, a curvatura da Terra não faz diferença. */
function toMeters(point: Point, origin: Point) {
  return {
    x: (point.longitude - origin.longitude) * METERS_PER_DEGREE * Math.cos((origin.latitude * Math.PI) / 180),
    y: (point.latitude - origin.latitude) * METERS_PER_DEGREE,
  };
}

/** Ponto das linhas mais próximo do alvo. */
function findNearest(lines: Point[][], target: Point): Point | null {
  let nearest: Point | null = null;

  for (const line of lines) {
    line.forEach((end, index) => {
      const start = line[Math.max(0, index - 1)];
      const a = toMeters(start, target);
      const b = toMeters(end, target);
      const lengthSquared = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
      const along = lengthSquared ? Math.min(1, Math.max(0, -(a.x * (b.x - a.x) + a.y * (b.y - a.y)) / lengthSquared)) : 0;
      const candidate = {
        latitude: start.latitude + (end.latitude - start.latitude) * along,
        longitude: start.longitude + (end.longitude - start.longitude) * along,
      };

      if (!nearest || distanceInMeters(candidate, target) < distanceInMeters(nearest, target)) {
        nearest = candidate;
      }
    });
  }

  return nearest;
}
