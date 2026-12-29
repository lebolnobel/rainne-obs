type DateInput = Date | string | number;

function toDate(input: DateInput): Date {
  if (!input) return new Date();

  const date = input instanceof Date ? input : new Date(input);
  return Number.isNaN(date?.getTime()) ? new Date() : date;
}

const shortFormatter = new Intl.DateTimeFormat('fr-BE', {
  day: '2-digit',
  month: 'long',
});

const fullFormatter = new Intl.DateTimeFormat('fr-BE', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

export function readableDate(rawDate: DateInput = new Date()): string {
  return shortFormatter.format(toDate(rawDate));
}

export function fullReadableDate(rawDate: DateInput = new Date()): string {
  return fullFormatter.format(toDate(rawDate));
}

export function toInputDate(rawDate: DateInput = new Date()): string {
  const date = toDate(rawDate);
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  // Local date, as expected by <input type="date"> (YYYY-MM-DD)
  return `${year}-${month}-${day}`;
}
