import { Business, TimeRange } from '../types';

export type OpenState = 'open' | 'closed' | 'unknown';

export interface BusinessOpenStatus {
  state: OpenState;
  label: string;
  detail?: string;
}

const DAY_NAMES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'] as const;

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function isWithinRange(nowMinutes: number, range: TimeRange): boolean {
  const start = toMinutes(range.open);
  const end = toMinutes(range.close);
  if (end <= start) {
    // Spans past midnight (e.g. 19:30 -> 00:00 or 17:00 -> 01:00)
    return nowMinutes >= start;
  }
  return nowMinutes >= start && nowMinutes < end;
}

function isWithinPreviousDaySpillover(nowMinutes: number, range: TimeRange): boolean {
  const start = toMinutes(range.open);
  const end = toMinutes(range.close);
  if (end <= start && end > 0) {
    // e.g. 17:00 -> 01:00: open after midnight until 01:00
    return nowMinutes < end;
  }
  return false;
}

export function getBusinessOpenStatus(
  business: Business,
  now: Date = new Date()
): BusinessOpenStatus {
  const schedule = business.schedule;
  if (!schedule) {
    return {
      state: 'unknown',
      label: 'Consultar horario',
    };
  }

  const day = now.getDay() as 0 | 1 | 2 | 3 | 4 | 5 | 6;
  const prevDay = ((day + 6) % 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  // Check spillover from previous night (e.g. 00:30 when yesterday closed at 01:00)
  const prevRanges = schedule[prevDay] ?? [];
  for (const range of prevRanges) {
    if (isWithinPreviousDaySpillover(nowMinutes, range)) {
      return {
        state: 'open',
        label: 'Abierto ahora',
        detail: `Hasta las ${range.close} hs`,
      };
    }
  }

  // Check today's ranges
  const todayRanges = schedule[day] ?? [];
  for (const range of todayRanges) {
    if (isWithinRange(nowMinutes, range)) {
      return {
        state: 'open',
        label: 'Abierto ahora',
        detail: `Hasta las ${range.close} hs`,
      };
    }
  }

  // Closed right now — find next opening slot today or upcoming days
  const nextToday = todayRanges.find((r) => toMinutes(r.open) > nowMinutes);
  if (nextToday) {
    return {
      state: 'closed',
      label: 'Cerrado',
      detail: `Abre hoy a las ${nextToday.open} hs`,
    };
  }

  for (let offset = 1; offset <= 7; offset++) {
    const checkDay = ((day + offset) % 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6;
    const ranges = schedule[checkDay];
    if (ranges && ranges.length > 0) {
      const dayLabel = offset === 1 ? 'mañana' : DAY_NAMES[checkDay];
      return {
        state: 'closed',
        label: 'Cerrado',
        detail: `Abre ${dayLabel} ${ranges[0].open} hs`,
      };
    }
  }

  return {
    state: 'closed',
    label: 'Cerrado',
  };
}

/** Strips Spanish accents/diacritics and lowercases for forgiving search */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
