import type { Order } from '@/models/Order';
import { buildAddressSearchQuery } from './orderInvite';

export type PartySchedule = Pick<Order, 'partyDate' | 'partyTime' | 'partyEndTime'>;

const DEFAULT_DURATION_HOURS = 4;

/** Datas sem fuso: valem no horário do local da festa, como a família digitou. */
export function getPartyRange(schedule?: Partial<PartySchedule> | null) {
  if (!schedule?.partyDate || !schedule.partyTime) {
    return null;
  }

  const start = new Date(`${schedule.partyDate}T${schedule.partyTime}`);
  if (Number.isNaN(start.getTime())) {
    return null;
  }

  const end = schedule.partyEndTime
    ? new Date(`${schedule.partyDate}T${schedule.partyEndTime}`)
    : new Date(start.getTime() + DEFAULT_DURATION_HOURS * 3_600_000);
  if (end <= start) {
    end.setDate(end.getDate() + 1); // Festa que passa da meia-noite.
  }

  return { start, end };
}

function formatHour(time: string) {
  const [hour, minute] = time.split(':');
  return `${Number(hour)}h${minute === '00' ? '' : minute}`;
}

/** "sábado, 10 de janeiro" */
export function formatPartyDay(schedule: PartySchedule) {
  const range = getPartyRange(schedule);
  if (!range) {
    return '';
  }

  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    // O ano só ajuda quando a data está longe; perto, é ruído.
    ...(Math.abs(range.start.getTime() - Date.now()) > 180 * 86_400_000 && { year: 'numeric' }),
  }).format(range.start);
}

/** "das 15h às 19h30" ou "às 15h" */
export function formatPartyHours({ partyTime, partyEndTime }: PartySchedule) {
  if (!partyTime) {
    return '';
  }

  const preposition = (time: string, plural: string, singular: string) =>
    time.startsWith('01:') ? singular : plural;

  return partyEndTime
    ? `${preposition(partyTime, 'das', 'da')} ${formatHour(partyTime)} ${preposition(partyEndTime, 'às', 'à')} ${formatHour(partyEndTime)}`
    : `${preposition(partyTime, 'às', 'à')} ${formatHour(partyTime)}`;
}

export function formatPartySchedule(schedule: PartySchedule) {
  return [formatPartyDay(schedule), formatPartyHours(schedule)].filter(Boolean).join(', ');
}

const pad = (value: number) => String(value).padStart(2, '0');
const toCalendarStamp = (date: Date) =>
  `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;

export function buildGoogleCalendarUrl(order: Order, inviteUrl: string) {
  const range = getPartyRange(order);
  if (!range) {
    return '';
  }

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Festa de ${order.name}`,
    dates: `${toCalendarStamp(range.start)}/${toCalendarStamp(range.end)}`,
    location: buildAddressSearchQuery(order),
    details: inviteUrl,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

/** Quebra linhas longas em até 75 bytes, como o formato iCalendar exige. */
function foldLine(line: string) {
  const encoder = new TextEncoder();
  const lines = [''];
  let size = 0;

  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 73) {
      lines.push('');
      size = 0;
    }
    lines[lines.length - 1] += char;
    size += bytes;
  }
  return lines.join('\r\n ');
}

/** Evento para a agenda do iPhone, Outlook e outras. */
export function buildCalendarFile(order: Order, inviteUrl: string) {
  const range = getPartyRange(order);
  if (!range) {
    return '';
  }

  const escape = (value: string) => value.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Convites Premium//PT-BR',
    'BEGIN:VEVENT',
    `UID:${order.slug || order.id}@convites`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART:${toCalendarStamp(range.start)}`,
    `DTEND:${toCalendarStamp(range.end)}`,
    `SUMMARY:${escape(`Festa de ${order.name}`)}`,
    `LOCATION:${escape(buildAddressSearchQuery(order))}`,
    `DESCRIPTION:${escape(inviteUrl)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ]
    .map(foldLine)
    .join('\r\n');
}
