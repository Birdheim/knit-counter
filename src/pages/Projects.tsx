import { useState } from "react";
import { Link } from "react-router-dom";
import { AccountChip } from "../components/AccountChip";
import { PageHeader } from "../components/PageHeader";
import { MAX_PROJECTS } from "../lib/clean";
import { deler, summary } from "../lib/pattern";
import { removeFromBank, restoreToBank } from "../lib/store";
import { useAppState } from "../lib/useStore";
import { useTitle } from "../lib/useTitle";
import { yarnHex } from "../lib/yarns";

/** «Mine prosjekter»: åpne et prosjekt eller lag et nytt. */
export default function Projects() {
  const state = useAppState();
  useTitle("Mine prosjekter");
  const n = state.projects.length;
  const full = n >= MAX_PROJECTS;
  /** oppskriften du nettopp slettet fra banken, så det kan angres */
  const [removed, setRemoved] = useState<ReturnType<typeof removeFromBank>>(null);

  return (
    <main className="page">
      <PageHeader back="/" backLabel="Til forsiden" title="Mine prosjekter" sub={n === 0 ? "Ingen ennå" : n === 1 ? "1 prosjekt" : `${n} prosjekter`}>
        <AccountChip />
      </PageHeader>

      <section className="sec">
        {full ? (
          <p>Du har {MAX_PROJECTS} prosjekter. Slett ett for å lage et nytt.</p>
        ) : (
          <Link className="primary-btn" to="/nytt"><span aria-hidden="true">+</span> {n === 0 ? "Lag ditt første prosjekt" : "Nytt prosjekt"}</Link>
        )}
        {n === 0 && <p>Her havner det du strikker på. Start med en oppskrift du legger inn selv, et eksempel, eller bare tell rader.</p>}
        <ul className="rows">
          {state.projects.map((p) => (
            <li key={p.id}>
              <Link className={p.id === state.activeId ? "rowbtn on" : "rowbtn"} to={`/prosjekt/${p.id}`}>
                <span className="dot" style={{ background: yarnHex(p.yarn) }} />
                <span className="txt">
                  <b>{p.name.trim() || "Uten navn"}</b>
                  <small>{summary(p)}{p.id === state.activeId ? " · sist åpnet" : ""}</small>
                </span>
                <svg className="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {(state.bank.length > 0 || removed) && (
        <section className="sec">
          <h2>Oppskriftsbanken</h2>
          <p>Oppskrifter du har lagret. Du velger dem når du lager et nytt prosjekt.</p>
          <ul className="rows">
            {state.bank.map((b) => (
              <li key={b.id}>
                <span className="rowbtn flat">
                  <span className="txt">
                    <b>{b.name}</b>
                    <small>{deler(b.parts.length)}</small>
                  </span>
                </span>
                <button className="x" type="button" aria-label={`Slett ${b.name} fra banken`} onClick={() => setRemoved(removeFromBank(b.id))}>×</button>
              </li>
            ))}
          </ul>
          <div className="undo" role="status" aria-live="polite">
            {removed && (
              <>
                <span>Slettet «{removed.entry.name}» fra banken.</span>
                <button className="btn" type="button" onClick={() => { restoreToBank(removed); setRemoved(null); }}>Angre</button>
              </>
            )}
          </div>
        </section>
      )}

      <p className="brand"><b>Rett &amp; Vrang</b>Du strikker, jeg teller.</p>
    </main>
  );
}
