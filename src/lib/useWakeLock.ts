/* Hold skjermen våken så lenge siden som bruker denne, er åpen.
   Nettleseren slipper låsen selv når du bytter app eller fane, så den hentes på nytt når siden
   blir synlig igjen. Får vi ikke lov (strømsparing, gammel nettleser), låser skjermen seg som før. */
import { useEffect } from "react";

export function useWakeLock() {
  useEffect(() => {
    if (!("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let asking = false;
    let closed = false;

    const ask = async () => {
      if (closed || lock || asking || document.visibilityState !== "visible") return;
      asking = true;
      try {
        const got = await navigator.wakeLock.request("screen");
        if (closed) {
          void got.release();
          return;
        }
        lock = got;
        got.addEventListener("release", () => {
          if (lock === got) lock = null;
        });
      } catch {
        /* ikke lov akkurat nå: prøv igjen neste gang siden blir synlig */
      } finally {
        asking = false;
      }
    };

    void ask();
    document.addEventListener("visibilitychange", ask);
    return () => {
      closed = true;
      document.removeEventListener("visibilitychange", ask);
      void lock?.release();
      lock = null;
    };
  }, []);
}
