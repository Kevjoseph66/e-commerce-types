/**
 * Opciones para formatear fechas.
 */
export interface FormatDateOptions {
  /** Locale (default: "es-MX") */
  locale?: string;
  /** Incluir hora (default: false) */
  includeTime?: boolean;
}

/**
 * Formatea una fecha ISO string a formato legible.
 *
 * @example
 * formatDate("2026-03-10T15:30:00Z")           // "10 mar 2026"
 * formatDate("2026-03-10T15:30:00Z", { includeTime: true }) // "10 mar 2026, 3:30 p.m."
 */
export function formatDate(isoString: string, options: FormatDateOptions = {}): string {
  const { locale = "es-MX", includeTime = false } = options;
  const date = new Date(isoString);

  const dateOptions: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(includeTime && { hour: "numeric", minute: "2-digit" }),
  };

  return new Intl.DateTimeFormat(locale, dateOptions).format(date);
}

/**
 * Retorna un string relativo como "hace 5 min", "hace 2 horas", "ayer", etc.
 *
 * @example
 * timeAgo("2026-03-10T15:30:00Z") // "hace 2 horas"
 */
export function timeAgo(isoString: string, locale = "es"): string {
  const date = new Date(isoString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const intervals: { label: Intl.RelativeTimeFormatUnit; seconds: number }[] = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
    { label: "second", seconds: 1 },
  ];

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return rtf.format(-count, interval.label);
    }
  }

  return rtf.format(0, "second");
}

/**
 * Formatea una fecha para mostrar en órdenes.
 * Si es hoy: "Hoy, 3:30 p.m."
 * Si es ayer: "Ayer, 3:30 p.m."
 * Si es esta semana: "Lunes, 3:30 p.m."
 * Otro: "10 mar 2026"
 */
export function formatOrderDate(isoString: string, locale = "es-MX"): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / 86400000);

  const timeStr = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);

  if (diffDays === 0) return `Hoy, ${timeStr}`;
  if (diffDays === 1) return `Ayer, ${timeStr}`;
  if (diffDays < 7) {
    const dayName = new Intl.DateTimeFormat(locale, { weekday: "long" }).format(date);
    return `${dayName}, ${timeStr}`;
  }

  return formatDate(isoString, { locale });
}
