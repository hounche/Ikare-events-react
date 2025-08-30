import type { EventItem } from "../store/events";
import { humanDate } from "../utils/date";

type Props = {
  event: EventItem;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function EventItem({ event, onEdit, onDelete }: Props) {
  return (
    <li className="event-item">
      <strong>{event.title}</strong>
      <small>
        Début: {humanDate(event.start)}
        {event.end && <> — Fin: {humanDate(event.end)}</>}
      </small>
      {event.description && <p>{event.description}</p>}

      <div className="actions">
        <button className="btn edit" onClick={() => onEdit(event.id)}>Éditer</button>
        <button className="btn delete" onClick={() => onDelete(event.id)}>Supprimer</button>
      </div>
    </li>
  );
}
