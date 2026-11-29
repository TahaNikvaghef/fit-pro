export type ExperienceDuration = { years: string; months: string; days: string };

export const emptyExperienceDuration: ExperienceDuration = { years: "", months: "", days: "" };

export function parseExperienceDuration(value: string): ExperienceDuration {
  const match = value.match(/^\s*(\d+)\s*سال\s*[،,]\s*(\d+)\s*ماه\s*[،,]\s*(\d+)\s*روز\s*$/);
  if (!match) return { ...emptyExperienceDuration };
  return { years: match[1], months: match[2], days: match[3] };
}

export function formatExperienceDuration(value: ExperienceDuration): string {
  if (![value.years, value.months, value.days].some(part => part !== "")) return "";
  const years = Number(value.years || 0);
  const months = Number(value.months || 0);
  const days = Number(value.days || 0);
  if (!Number.isInteger(years) || years < 0 || years > 80) return "";
  if (!Number.isInteger(months) || months < 0 || months > 11) return "";
  if (!Number.isInteger(days) || days < 0 || days > 30) return "";
  return `${years} سال، ${months} ماه، ${days} روز`;
}
