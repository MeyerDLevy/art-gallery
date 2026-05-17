import { useState } from "react";

type Props = {
  onGenerate: (prompt: string) => void;
  disabled: boolean;
  isGenerating: boolean;
  roundOver: boolean;
  onRestart: () => void;
  error: string | null;
};

export default function Workspace({
  onGenerate,
  disabled,
  isGenerating,
  roundOver,
  onRestart,
  error,
}: Props) {
  const [prompt, setPrompt] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed) return;
    onGenerate(trimmed);
    setPrompt("");
  }

  return (
    <section style={styles.panel} aria-label="Workspace">
      <h2 style={styles.h2}>Studio</h2>
      <p style={styles.help}>
        Describe a piece. When the timer hits zero, the doors open and the critics walk in.
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="A neon koi pond at dusk, painted in the style of Rothko…"
          rows={5}
          disabled={disabled}
          style={{
            ...styles.textarea,
            opacity: disabled ? 0.6 : 1,
          }}
        />
        <button
          type="submit"
          disabled={disabled || prompt.trim().length === 0}
          style={{
            ...styles.button,
            opacity: disabled || prompt.trim().length === 0 ? 0.5 : 1,
            cursor: disabled || prompt.trim().length === 0 ? "not-allowed" : "pointer",
          }}
        >
          {isGenerating ? "Generating…" : roundOver ? "Round over" : "Generate"}
        </button>
      </form>

      {error && <p style={styles.error}>{error}</p>}

      {roundOver && (
        <div style={styles.roundOverBox}>
          <strong>The doors are open.</strong>
          <span style={{ color: "var(--text-dim)" }}>
            In Phase 2 this is where the NPCs evaluate your work. For now, start a new round.
          </span>
          <button type="button" onClick={onRestart} style={styles.secondaryButton}>
            Start a new round
          </button>
        </div>
      )}
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  panel: {
    background: "var(--bg-elev)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 12,
    height: "fit-content",
  },
  h2: { margin: 0, fontSize: 16, color: "var(--text-dim)", letterSpacing: 1, textTransform: "uppercase" },
  help: { margin: 0, color: "var(--text-dim)", fontSize: 14 },
  form: { display: "flex", flexDirection: "column", gap: 12 },
  textarea: {
    background: "var(--bg-elev-2)",
    color: "var(--text)",
    border: "1px solid var(--border)",
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    lineHeight: 1.4,
    resize: "vertical",
    outline: "none",
  },
  button: {
    background: "var(--accent)",
    color: "#1a1428",
    border: "none",
    borderRadius: 8,
    padding: "12px 16px",
    fontWeight: 600,
    fontSize: 15,
    letterSpacing: 0.3,
  },
  secondaryButton: {
    alignSelf: "flex-start",
    background: "transparent",
    color: "var(--accent)",
    border: "1px solid var(--accent)",
    borderRadius: 8,
    padding: "8px 14px",
    fontWeight: 600,
    fontSize: 14,
  },
  error: {
    margin: 0,
    color: "var(--danger)",
    fontSize: 13,
    background: "rgba(224,107,107,0.08)",
    border: "1px solid rgba(224,107,107,0.3)",
    padding: "8px 10px",
    borderRadius: 6,
  },
  roundOverBox: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginTop: 4,
    padding: 12,
    background: "var(--bg-elev-2)",
    border: "1px dashed var(--border)",
    borderRadius: 8,
  },
};
