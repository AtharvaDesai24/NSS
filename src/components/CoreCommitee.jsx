import { useState } from "react";
import { CORE, TEAMS } from "../data/coreData";

const initials = (n) =>
  n
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

const TABS = [
  ["core", "Core Committee"],
  ["teams", "Teams"],
];

export default function CoreCommittee() {
  const [tab, setTab] = useState("core");
  const [q, setQ] = useState("");

  const k = q.trim().toLowerCase();
  const shown = TEAMS.filter(
    (t) =>
      !k ||
      [t.dept, t.head, t.coHead || "", ...t.members]
        .join("|")
        .toLowerCase()
        .includes(k),
  );

  return (
    <section className="container section" id="core">
      <span className="eyebrow">Committee</span>
      <h2 className="section-title">The people behind NSS</h2>

      <div className="core-tabs" role="tablist">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            className="core-tab"
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "core" && (
        <div className="core-grid">
          {CORE.map((m) => (
            <article className="core-card" key={m.name}>
              {m.photo ? (
                <img
                  className="core-photo"
                  src={m.photo}
                  alt={m.name}
                  loading="lazy"
                />
              ) : (
                <div className="core-photo core-initials" aria-hidden="true">
                  {initials(m.name)}
                </div>
              )}
              <span className="badge gold">{m.role}</span>
              <h3>{m.name}</h3>
              <p>{m.branch}</p>
              <p>{m.year}</p>
            </article>
          ))}
        </div>
      )}

      {tab === "teams" && (
        <>
          <input
            className="core-input"
            type="search"
            placeholder="Search a team or member"
            aria-label="Search teams"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <div className="core-grid core-grid-wide">
            {shown.map((t) => (
              <article className="core-card team-card" key={t.dept}>
                <span className="eyebrow">
                  {(t.members || []).length + 1} members
                </span>
                <h3>{t.dept}</h3>

                <div className="team-line">
                  {t.head} <span className="badge">Head</span>
                </div>
                {t.coHead && (
                  <div className="team-line">
                    {t.coHead} <span className="badge gold">Co-Head</span>
                  </div>
                )}
                <ul className="team-list">
                  {(t.members || [])
                    .filter((n) => n !== t.coHead)
                    .map((n) => (
                      <li key={`${t.dept}-${n}`}>{n}</li>
                    ))}
                </ul>
              </article>
            ))}
            {shown.length === 0 && <p>No team or member matches “{q}”.</p>}
          </div>
        </>
      )}
    </section>
  );
}
