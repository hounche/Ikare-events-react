import type { EventItem } from "../store/events";
import EventItem from "./EventItem";

type Props = {
  events: EventItem[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function EventList({ events, onEdit, onDelete }: Props) {
  if (!events.length) {
    return <p style={{ color: "#666", fontStyle: "italic" }}>Aucun événement pour le moment.</p>;
  }

  return (
    <ul className="event-list">
      {events.map((e) => (
        <EventItem key={e.id} event={e} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}
