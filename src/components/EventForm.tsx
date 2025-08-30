import { useEffect, useState } from "react";
import type { EventItem } from "../store/events";
import { toISO, toLocalInputValue } from "../utils/date";

type Props = {
  initial?: EventItem;
  onSubmit: (e: Omit<EventItem, "id">) => void;
  onCancel?: () => void;
};

export default function EventForm({ initial, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [start, setStart] = useState(toLocalInputValue(initial?.start));
  const [end, setEnd] = useState(toLocalInputValue(initial?.end));
  const [error, setError] = useState<string>("");

  useEffect(() => {
    setTitle(initial?.title ?? "");
    setDescription(initial?.description ?? "");
    setStart(toLocalInputValue(initial?.start));
    setEnd(toLocalInputValue(initial?.end));
    setError("");
  }, [initial]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) return setError("Le titre est requis.");
    if (!start) return setError("La date/heure de début est requise.");

    const startISO = toISO(start);
    const endISO = end ? toISO(end) : undefined;

    if (endISO && new Date(endISO) < new Date(startISO)) {
      return setError("La date de fin doit être ≥ à la date de début.");
    }

    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      start: startISO,
      end: endISO,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Nouvel événement</h2>

      <label>
        <span>Titre *</span>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          aria-invalid={!!error && !title.trim()}
        />
      </label>

      <label>
        <span>Début *</span>
        <input
          type="datetime-local"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          required
        />
      </label>

      <label>
        <span>Fin (optionnel)</span>
        <input
          type="datetime-local"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
        />
      </label>

      <label>
        <span>Description (optionnel)</span>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      {error && <p style={{ color: "#d32f2f", fontSize: "0.9rem" }}>{error}</p>}

      <div className="row-actions">
        <button type="submit" className="btn btn-primary">
          {initial ? "Enregistrer" : "Ajouter"}
        </button>
        {initial && (
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}
