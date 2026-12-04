import { captureDates } from './capture-dates.js';

// Article/interview documentation dates must be supplied separately from their photographs.
export function documentationDate(item) {
  const value = item.documentedOn || captureDates[item.src] || null;
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const parsed = new Date(value + 'T00:00:00Z');
  return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value ? null : value;
}

export function formatCaptureDate(date, language = 'en') {
  return new Intl.DateTimeFormat(language === 'ta' ? 'ta-IN' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  }).format(new Date(date + 'T00:00:00Z'));
}
