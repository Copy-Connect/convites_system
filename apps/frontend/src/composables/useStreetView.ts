import { computed, ref, watch } from 'vue';
import type { MapPoint, Order } from '@/models/Order';
import { InvitesService } from '@/services/InvitesService';
import { OrdersService } from '@/services/OrdersService';
import { buildStreetViewUrl } from '@/utils/orderInvite';

/** Endereço e texto do botão da rua. Enquanto o ponto não chega, o botão já abre o Google Maps. */
export function useStreetView(getOrder: () => Order | null | undefined, getPublicSlug: () => string | undefined) {
  const point = ref<MapPoint | null>(null);

  watch(
    () => [getPublicSlug(), getOrder()?.id, getOrder()?.street],
    async () => {
      const slug = getPublicSlug();
      const order = getOrder();
      if (!order?.street || !(slug || order.id)) {
        return;
      }

      try {
        const { location } = slug ? await InvitesService.getLocation(slug) : await OrdersService.getLocation(order.id!);
        point.value = location;
      } catch {
        // O botão continua abrindo o endereço no Google Maps.
      }
    },
    { immediate: true },
  );

  return {
    /** Nem toda rua foi fotografada pelo Google: com o Street View, o mapa fica como segunda opção. */
    mapsUrl: computed(() => (point.value ? buildStreetViewUrl(getOrder()) : '')),
    streetViewUrl: computed(() => buildStreetViewUrl(getOrder(), point.value)),
    streetViewLabel: computed(() => (point.value ? 'Ver a rua no Street View' : 'Abrir no Google Maps')),
  };
}
