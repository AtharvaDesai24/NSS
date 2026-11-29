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
  ["cohead", "Co-Head Selection"],
];

export default function CoreCommittee() {
  const [tab, setTab] = useState("core");
  const [q, setQ] = useState("");
  const [coHeads, setCoHeads] = useState({});
  const [dept, setDept] = useState("");
  const [choice, setChoice] = useState("");
  const [msg, setMsg] = useState("");

  const team = TEAMS.find((t) => t.dept === dept);
  const k = q.trim().toLowerCase();
  const shown = TEAMS.filter(
    (t) =>
      !k || [t.dept, t.head, ...t.members].join("|").toLowerCase().includes(k),
  );

  const confirm = () => {
    setCoHeads({ ...coHeads, [dept]: choice });
    setMsg(`Co-Head for ${dept} set to ${choice}`);
    setChoice("");
  };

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
                <span className="eyebrow">{t.members.length + 1} members</span>
                <h3>{t.dept}</h3>
                <div className="team-line">
                  <span className="badge">Head</span> {t.head}
                </div>
                {coHeads[t.dept] && (
                  <div className="team-line">
                    <span className="badge gold">Co-Head</span>{" "}
                    {coHeads[t.dept]}
                  </div>
                )}
                <ul className="team-list">
                  {t.members.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </article>
            ))}
            {shown.length === 0 && <p>No team or member matches “{q}”.</p>}
          </div>
        </>
      )}

      {tab === "cohead" && (
        <div className="core-card cohead-box">
          <h3>Choose a co-head</h3>
          <select
            className="core-input"
            aria-label="Select team"
            value={dept}
            onChange={(e) => {
              setDept(e.target.value);
              setChoice("");
              setMsg("");
            }}
          >
            <option value="">Choose a team…</option>
            {TEAMS.map((t) => (
              <option key={t.dept} value={t.dept}>
                {t.dept}
              </option>
            ))}
          </select>

          {team && (
            <>
              <p>
                Team head: <b>{team.head}</b>. Pick one member as co-head.
              </p>
              {team.members.map((n) => (
                <label className="cohead-opt" key={n}>
                  <input
                    type="radio"
                    name="cohead"
                    checked={choice === n}
                    onChange={() => setChoice(n)}
                  />
                  {n}
                  {coHeads[dept] === n ? " (current co-head)" : ""}
                </label>
              ))}
              <button
                className="btn btn-primary"
                disabled={!choice}
                onClick={confirm}
              >
                Confirm co-head
              </button>
            </>
          )}
          {msg && (
            <p role="status">
              <b>{msg}</b>
            </p>
          )}
        </div>
      )}
    </section>
  );
}
