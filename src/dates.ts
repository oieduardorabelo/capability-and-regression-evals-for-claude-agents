/** Fixed "today", so day 30 stays day 30 on every run. */
export const TODAY = "2026-11-30";

const DAY = 86_400_000;
export const daysAgo = (date: string) => Math.round((Date.parse(TODAY) - Date.parse(date)) / DAY);
export const dateDaysAgo = (n: number) =>
  new Date(Date.parse(TODAY) - n * DAY).toISOString().slice(0, 10);
