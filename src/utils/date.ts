import { format, parseISO, isValid } from "date-fns";

/** "YYYY-MM-DDTHH:mm" (valeur d'un input datetime-local)*/
export const toISO = (localDateTime: string) => {
  const d = new Date(localDateTime);
  return d.toISOString();
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Convertit un ISO en valeur */
export const toLocalInputValue = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(+d)) return "";
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
};

/** Affichage humain d'une date ISO */
export const humanDate = (iso: string) => {
  try {
    const d = parseISO(iso);
    return isValid(d) ? format(d, "PPpp") : iso;
  } catch {
    return iso;
  }
};

export const isWithinDayRange = (iso: string, from: string, to: string) => {
  const d = new Date(iso);
  if (Number.isNaN(+d)) return false;

  // On compare sur le jour (sans l'heure)
  const dayOnlyTs = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

  const fromTs = from ? new Date(from + "T00:00:00").getTime() : -Infinity;
  const toTs   = to   ? new Date(to   + "T23:59:59").getTime() : +Infinity;

  return dayOnlyTs >= fromTs && dayOnlyTs <= toTs;
};

/** Filtre texte basique (case-insensitive) sur un ou plusieurs champs */
export const matchesQuery = (q: string, ...fields: (string | undefined)[]) => {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  return fields.some((f) => (f ?? "").toLowerCase().includes(needle));
};
