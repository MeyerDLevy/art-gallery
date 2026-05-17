import { useEffect, useState } from "react";
import { generatePiece, pingHealth } from "./api";
import Workspace from "./components/Workspace";
import Gallery from "./components/Gallery";
import Timer from "./components/Timer";
import type { HealthStatus, Piece } from "./types";

const ROUND_SECONDS = 120;

export default function App() {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(ROUND_SECONDS);
  const [health, setHealth] = useState<HealthStatus>("checking");

  // Boot ping: confirm we can talk to the backend.
  useEffect(() => {
    let cancelled = false;
    pingHealth()
      .then(() => !cancelled && setHealth("ok"))
      .catch(() => !cancelled && setHealth("error"));
    return () => {
      cancelled = true;
    };
  }, []);

  // Round timer.
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [secondsLeft]);

  const roundOver = secondsLeft <= 0;

  async function handleGenerate(prompt: string) {
    setError(null);
    setIsGenerating(true);
    try {
      const piece = await generatePiece(prompt);
      setPieces((prev) => [piece, ...prev]);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setIsGenerating(false);
    }
  }

  function handleRestart() {
    setPieces([]);
    setError(null);
    setSecondsLeft(ROUND_SECONDS);
  }

  return (
    <div style={styles.shell}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>Art Gallery Game</h1>
          <p style={styles.subtitle}>Phase 1 scaffold — workspace, timer, gallery</p>
        </div>
        <div style={styles.headerRight}>
          <HealthPill status={health} />
          <Timer secondsLeft={secondsLeft} />
        </div>
      </header>

      <main style={styles.main}>
        <Workspace
          onGenerate={handleGenerate}
          disabled={isGenerating || roundOver}
          isGenerating={isGenerating}
          roundOver={roundOver}
          onRestart={handleRestart}
          error={error}
        />
        <Gallery pieces={pieces} />
      </main>

      <footer style={styles.footer}>
        <span style={{ color: "var(--text-dim)" }}>
          Showing night arrives when the timer hits zero. NPC critics ship in Phase 2.
        </span>
      </footer>
    </div>
  );
}

function HealthPill({ status }: { status: HealthStatus }) {
  const label =
    status === "ok" ? "backend online" : status === "checking" ? "checking…" : "backend offline";
  const color =
    status === "ok" ? "var(--ok)" : status === "checking" ? "var(--text-dim)" : "var(--danger)";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: 12,
        color,
        border: `1px solid ${color}`,
        borderRadius: 999,
        padding: "4px 10px",
        textTransform: "uppercase",
        letterSpacing: 0.5,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: color,
        }}
      />
      {label}
    </span>
  );
}

const styles: Record<string, React.CSSProperties> = {
  shell: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    maxWidth: 1280,
    margin: "0 auto",
    padding: "24px 32px 48px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 16,
    borderBottom: "1px solid var(--border)",
  },
  headerRight: { display: "flex", alignItems: "center", gap: 16 },
  title: { margin: 0, fontSize: 28, letterSpacing: -0.5 },
  subtitle: { margin: "4px 0 0", color: "var(--text-dim)", fontSize: 13 },
  main: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2fr)",
    gap: 24,
    padding: "24px 0",
    flex: 1,
    minHeight: 0,
  },
  footer: {
    paddingTop: 16,
    borderTop: "1px solid var(--border)",
    fontSize: 12,
  },
};
