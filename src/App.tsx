import { useEffect, useState } from "react";
import "./App.scss";
import type { Advisor, Channel } from "./types";
import { REFRESH_MS, useAdvisors } from "./hooks/useAdvisors";
import { useTheme } from "./hooks/useTheme";
import { AdvisorCard } from "./components/AdvisorCard";
import { AdvisorCardSkeleton } from "./components/AdvisorCardSkeleton";
import { ThemeToggle } from "./components/ThemeToggle";

export default function App() {
  const { advisors, status, lastUpdated, reload } = useAdvisors();
  const { theme, toggle } = useTheme();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  const handleAct = (advisor: Advisor, channel: Channel) => {
    const verb = channel === "call" ? "Calling" : "Starting chat with";
    setToast(`${verb} ${advisor.name}…`);
  };

  return (
    <div className="page">
      <ThemeToggle theme={theme} onToggle={toggle} />
      <header className="page__head">
        <h1>Advisor Availability</h1>
        <p className="page__sub">Connect with an advisor by call or chat.</p>
        {status === "ready" && lastUpdated && (
          <p className="page__live">
            <span className="page__live-dot" />
            Live · availability refreshes every {REFRESH_MS / 1000}s
          </p>
        )}
      </header>

      <main className="listing">
        {status === "loading" &&
          Array.from({ length: 4 }).map((_, i) => (
            <AdvisorCardSkeleton key={i} />
          ))}

        {status === "error" && (
          <div className="state state--error" role="alert">
            <p>We couldn't load advisors right now.</p>
            <button type="button" className="retry" onClick={reload}>
              Try again
            </button>
          </div>
        )}

        {status === "ready" &&
          advisors.map((advisor) => (
            <AdvisorCard key={advisor.id} advisor={advisor} onAct={handleAct} />
          ))}
      </main>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
