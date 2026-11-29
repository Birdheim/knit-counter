import { Link } from "react-router-dom";
import { AccountChip } from "../components/AccountChip";
import { Scene } from "../components/Scene";
import { summary } from "../lib/pattern";
import { findProject } from "../lib/store";
import { toggleTheme, useTheme } from "../lib/theme";
import { useAppState } from "../lib/useStore";
import { useTitle } from "../lib/useTitle";

/** Forsiden: tegningen, navnet og veien videre. */
export default function Home() {
  const state = useAppState();
  useTitle();
  const dark = useTheme() === "dark";
  const n = state.projects.length;
  const current = findProject(state, state.activeId) ?? state.projects[0];
  const started = !!current && state.projects.some((p) => p.count > 0);

  return (
    <main className="home">
      <div className="home-bar"><AccountChip /></div>
      <div className="home-scene">
        <Scene lit={dark} />
        <button
          className="lamp-btn" type="button" aria-pressed={dark}
          aria-label="Kveldsmodus" title={dark ? "Slå av lampa" : "Slå på lampa"}
          onClick={toggleTheme}
        />
      </div>
      <div className="home-text">
        <h1 className="wordmark">Rett <span>&amp;</span> Vrang</h1>
        <p className="tagline">Du strikker, jeg teller.</p>
        <nav className="ctas" aria-label="Hovedmeny">
          {started && (
            <Link className="cta" to={`/prosjekt/${current.id}`}>
              <b>Fortsett å strikke</b>
              <small>{current.name.trim() || "Uten navn"} · {summary(current)}</small>
            </Link>
          )}
          {n === 0 ? (
            <Link className="cta" to="/nytt">
              <b>Lag ditt første prosjekt</b>
              <small>Gi det et navn og legg inn oppskriften</small>
            </Link>
          ) : (
            <Link className={started ? "cta plain" : "cta"} to="/prosjekter">
              <b>Mine prosjekter</b>
              <small>{n === 1 ? "1 prosjekt" : `${n} prosjekter`}</small>
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
