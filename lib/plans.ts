// FateCal plans. Prices live in Stripe under these lookup keys; the app creates them on first use.
export type Plan = 'free' | 'basic' | 'premium';
export type Interval = 'month' | 'year';

export const PRICES: Record<Exclude<Plan, 'free'>, Record<Interval, { cents: number; lookup: string }>> = {
  basic: { month: { cents: 599, lookup: 'fatecal_basic_monthly' }, year: { cents: 4799, lookup: 'fatecal_basic_yearly' } },
  premium: { month: { cents: 999, lookup: 'fatecal_premium_monthly' }, year: { cents: 7999, lookup: 'fatecal_premium_yearly' } },
};
// Brazil pays in reais (and can use Pix). Same plans, local price points.
export type Cur = 'usd' | 'brl';
export const PRICES_BRL: typeof PRICES = {
  basic: { month: { cents: 1490, lookup: 'fatecal_basic_monthly_brl' }, year: { cents: 11990, lookup: 'fatecal_basic_yearly_brl' } },
  premium: { month: { cents: 2490, lookup: 'fatecal_premium_monthly_brl' }, year: { cents: 19990, lookup: 'fatecal_premium_yearly_brl' } },
};
export const priceTable = (cur: Cur = 'usd') => (cur === 'brl' ? PRICES_BRL : PRICES);
export const fmtMoney = (cents: number, cur: Cur = 'usd') => (cur === 'brl' ? `R$${(cents / 100).toFixed(2).replace('.', ',')}` : `$${(cents / 100).toFixed(2)}`);
// Country from Vercel's edge header; Brazil → reais.
export const curFor = (country?: string | null): Cur => (country?.toUpperCase() === 'BR' ? 'brl' : 'usd');
export const TRIAL_DAYS = 7;
// Premium checkout opens once its own features (compatibility, morning email) ship.
export const PREMIUM_OPEN = false;

export interface Limits {
  askPerDay: number;       // FateBot questions per day
  parsePerDay: number;     // events added by one sentence (app, voice or WhatsApp) per day
  photos: boolean;         // photo questions
  manualPerDay: number;    // events you can add per day
  syncCalendar: boolean;   // Google Calendar + iCal
  mailForwarding: boolean; // forwarding address
  fullReasons: boolean;    // move suggestions and full why
  nextYearStars: boolean;  // next year's flying stars
  homeChecksPerMonth: number;
}
export const LIMITS: Record<Plan, Limits> = {
  free: { askPerDay: 3, parsePerDay: 5, photos: false, manualPerDay: 1000, syncCalendar: false, mailForwarding: false, fullReasons: false, nextYearStars: false, homeChecksPerMonth: 1 },
  basic: { askPerDay: 30, parsePerDay: 100, photos: true, manualPerDay: 1000, syncCalendar: true, mailForwarding: true, fullReasons: true, nextYearStars: true, homeChecksPerMonth: 3 },
  premium: { askPerDay: 200, parsePerDay: 300, photos: true, manualPerDay: 1000, syncCalendar: true, mailForwarding: true, fullReasons: true, nextYearStars: true, homeChecksPerMonth: 1000 },
};
export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

// Free-access codes. Each person can use one code once; `max` is the total number of people.
// A link like https://fatecal.com/?code=FATECAL2027 fills it in automatically after sign-up.
export const PROMOS: Record<string, { plan: Exclude<Plan, 'free'>; days: number; max: number }> = {
  FATECAL2027: { plan: 'basic', days: 365, max: 100 },
};
