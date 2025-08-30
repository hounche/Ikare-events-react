import { useState, useEffect } from "react";

export type Filters = { q: string; from: string; to: string };

type Props = {
  value: Filters;
  onChange: (f: Filters) => void;
  onClear?: () => void;
};

export default function FilterBar({ value, onChange, onClear }: Props) {
  const [q, setQ] = useState(value.q);
  const [from, setFrom] = useState(value.from);
  const [to, setTo] = useState(value.to);

  useEffect(() => {
    setQ(value.q);
    setFrom(value.from);
    setTo(value.to);
  }, [value]);

  return (
    <div className="filterbar">
      {/* Recherche avec icône */}
      <div className="filter-field">
        <label className="filter-label" htmlFor="q">Recherche</label>

        <div className="search-input">
          <span className="icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>

          <input
            id="q"
            placeholder="Titre ou description…"
            value={q}
            onChange={(e) => {
              const v = e.target.value;
              setQ(v);
              onChange({ q: v, from, to });
            }}
          />
        </div>
      </div>

      {/* Du */}
      <div className="filter-field">
        <label className="filter-label" htmlFor="from">Du (inclus)</label>
        <input
          id="from"
          type="date"
          value={from}
          onChange={(e) => {
            const v = e.target.value;
            setFrom(v);
            onChange({ q, from: v, to });
          }}
        />
      </div>

      {/* Au + Clear */}
      <div className="filter-field">
        <label className="filter-label" htmlFor="to">Au (inclus)</label>
        <div className="filter-to">
          <input
            id="to"
            type="date"
            value={to}
            onChange={(e) => {
              const v = e.target.value;
              setTo(v);
              onChange({ q, from, to: v });
            }}
          />
          <button
            type="button"
            className="btn btn-light"
            title="Effacer les filtres"
            onClick={() => {
              setQ(""); setFrom(""); setTo("");
              onChange({ q: "", from: "", to: "" });
              onClear?.();
            }}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
