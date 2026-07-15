export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export const INTERVAL_OPTIONS = [3, 6, 9, 12, 24] as const;
export type IntervalHours = (typeof INTERVAL_OPTIONS)[number];

export const WINDOW_MIN_HOUR = 8;
export const WINDOW_MAX_HOUR = 21;

export const REDIAL_MIN = 0;
export const REDIAL_MAX = 10;

const REDIAL_COUNT_PENALTY: Record<number, number> = {
  0: -100,
  1: -90,
  2: -55,
  3: -31,
  4: -13,
  5: 0,
  6: 0,
  7: 0,
  8: -19,
  9: -43,
  10: -76,
};

const INTERVAL_PENALTY: Record<number, number> = {
  3: 0,
  6: 0,
  9: -12,
  12: -22,
  24: -34,
};

const DAYS_PENALTY: Record<number, number> = {
  0: -40,
  1: -40,
  2: -30,
  3: -20,
  4: -10,
  5: 0,
  6: 0,
  7: 0,
};

const WINDOW_PENALTY: Record<number, number> = {
  3: -33,
  4: -26,
  5: -20,
  6: -13,
  7: -7,
  8: 0,
  9: 0,
  10: 0,
  11: 0,
  12: 0,
  13: 0,
};

function lookup(table: Record<number, number>, key: number): number {
  if (key in table) return table[key];
  const keys = Object.keys(table).map(Number);
  const min = Math.min(...keys);
  const max = Math.max(...keys);
  return table[Math.max(min, Math.min(max, Math.round(key)))];
}

export const redialCountPenalty = (redials: number) =>
  lookup(REDIAL_COUNT_PENALTY, redials);

export const intervalPenalty = (hours: number) => lookup(INTERVAL_PENALTY, hours);

export const daysPenalty = (dayCount: number) => lookup(DAYS_PENALTY, dayCount);

export const windowPenalty = (windowHours: number) =>
  lookup(WINDOW_PENALTY, windowHours);

export type WeatherLevel = 1 | 2 | 3 | 4;

export const WEATHER_BANDS: { level: WeatherLevel; min: number; max: number }[] = [
  { level: 1, min: 82, max: 100 },
  { level: 2, min: 62, max: 81 },
  { level: 3, min: 42, max: 61 },
  { level: 4, min: 0, max: 41 },
];

export function weatherLevel(score: number): WeatherLevel {
  const band = WEATHER_BANDS.find((b) => score >= b.min && score <= b.max);
  return band?.level ?? 4;
}

export interface CampaignSettings {
  days: Weekday[];
  window: [number, number];
  redials: number;
  interval: IntervalHours;
}

export interface PenaltyBreakdown {
  days: number;
  window: number;
  redials: number;
  interval: number;
}

export interface ScoreResult {
  score: number;
  level: WeatherLevel;
  penalties: PenaltyBreakdown;
}

export const OPTIMAL_SETTINGS: CampaignSettings = {
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  window: [WINDOW_MIN_HOUR, WINDOW_MAX_HOUR],
  redials: 5,
  interval: 3,
};

export function computeScore(settings: CampaignSettings): ScoreResult {
  const windowHours = settings.window[1] - settings.window[0];

  const penalties: PenaltyBreakdown = {
    days: daysPenalty(settings.days.length),
    window: windowPenalty(windowHours),
    redials: redialCountPenalty(settings.redials),
    interval: intervalPenalty(settings.interval),
  };

  const raw =
    100 + penalties.days + penalties.window + penalties.redials + penalties.interval;
  const score = Math.max(0, raw);

  return { score, level: weatherLevel(score), penalties };
}
