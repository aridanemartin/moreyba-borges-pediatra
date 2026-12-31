const parse = (iso?: string) => {
  if (!iso) return undefined;
  const date = new Date(`${iso.slice(0, 10)}T12:00:00`);
  return Number.isNaN(date.getTime()) ? undefined : date;
};

/** Fecha ISO (2026-05-04) en texto castellano: «4 de mayo de 2026». */
export function formatDate(iso?: string): string {
  const date = parse(iso);
  return date ? new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(date) : '';
}

/** Fecha con día de la semana: «sábado, 23 de enero». */
export function formatWeekday(iso?: string): string {
  const date = parse(iso);
  return date ? new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }).format(date) : '';
}

/** Número de WhatsApp en formato internacional para wa.me (España por defecto). */
export function whatsappNumber(telefono?: string): string | undefined {
  const digits = (telefono ?? '').replace(/\D/g, '');
  if (!digits) return undefined;
  return digits.length === 9 ? `34${digits}` : digits;
}

/** Enlace de WhatsApp con un mensaje inicial. */
export function whatsappUrl(telefono?: string, mensaje?: string): string | undefined {
  const numero = whatsappNumber(telefono);
  if (!numero) return undefined;
  return `https://wa.me/${numero}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`;
}

/** Enlace de «Pedir cita»: la página de reserva del panel o, si no la hay, WhatsApp. */
export function citaUrl(contacto: { whatsapp?: string; reserva?: string }, mensaje?: string): string | undefined {
  const reserva = contacto.reserva?.trim();
  return reserva || whatsappUrl(contacto.whatsapp, mensaje);
}
