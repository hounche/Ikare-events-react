import { useMemo, useState } from "react";
import "./App.css";

import FilterBar, { type Filters } from "./components/FilterBar";
import EventForm from "./components/EventForm";
import EventList from "./components/EventList";

import { useEvents, type EventItem } from "./store/events";
import { isWithinDayRange, matchesQuery } from "./utils/date";

type SortKey = "date-asc" | "date-desc" | "title-asc";

export default function App() {
  const { events, add, update, remove, clear } = useEvents();

  // Etat UI
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>({ q: "", from: "", to: "" });
  const [sort, setSort] = useState<SortKey>("date-asc");

  // Tri
  const sorted = useMemo(() => {
    const copy = [...events];
    switch (sort) {
      case "date-desc":
        return copy.sort((a, b) => +new Date(b.start) - +new Date(a.start));
      case "title-asc":
        return copy.sort((a, b) => a.title.localeCompare(b.title, "fr"));
      case "date-asc":
      default:
        return copy.sort((a, b) => +new Date(a.start) - +new Date(b.start));
    }
  }, [events, sort]);

  // Filtres
  const filtered = useMemo(() => {
    return sorted.filter(
      (e) =>
        matchesQuery(filters.q, e.title, e.description) &&
        isWithinDayRange(e.start, filters.from, filters.to)
    );
  }, [sorted, filters]);

  // Evenement en cours d'édition
  const editingEvent: EventItem | undefined = useMemo(
    () => sorted.find((e) => e.id === editingId),
    [sorted, editingId]
  );

  return (
    <div className="app">
      <header>
        <h1>IKare — Événements horodatés</h1>
        <button onClick={clear} aria-label="Réinitialiser les données">
          Reset données
        </button>
      </header>

      <main>
        {/* Barre de filtres */}
        <FilterBar
          value={filters}
          onChange={setFilters}
          onClear={() => setFilters({ q: "", from: "", to: "" })}
        />

        {/* Formulaire ajout/édition */}
        {editingEvent ? (
          <EventForm
            initial={editingEvent}
            onSubmit={(payload) => {
              update(editingEvent.id, payload);
              setEditingId(null);
            }}
            onCancel={() => setEditingId(null)}
          />
        ) : (
          <EventForm
            onSubmit={(payload) => {
              add(payload);
            }}
          />
        )}

        {/* Liste + contrôles */}
        <section>
          <div className="section-header">
            <h2>Événements</h2>
            <div className="controls">
              <span className="badge">
                {filtered.length} / {sorted.length}
              </span>
              <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: "#666", fontSize: ".9rem" }}>Trier</span>
                <select
                  className="select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  aria-label="Trier les événements"
                >
                  <option value="date-asc">Date ↑</option>
                  <option value="date-desc">Date ↓</option>
                  <option value="title-asc">Titre A→Z</option>
                </select>
              </label>
            </div>
          </div>

          <EventList
            events={filtered}
            onEdit={(id) => setEditingId(id)}
            onDelete={(id) => remove(id)}
          />
        </section>
      </main>
    </div>
  );
}
