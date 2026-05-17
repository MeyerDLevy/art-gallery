type Props = { secondsLeft: number };

export default function Timer({ secondsLeft }: Props) {
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const display = `${mins}:${secs.toString().padStart(2, "0")}`;
  const urgent = secondsLeft <= 15 && secondsLeft > 0;
  const done = secondsLeft <= 0;

  const color = done ? "var(--danger)" : urgent ? "var(--accent-strong)" : "var(--text)";

  return (
    <div
      style={{
        fontVariantNumeric: "tabular-nums",
        fontWeight: 600,
        fontSize: 28,
        color,
        letterSpacing: 1,
        minWidth: 80,
        textAlign: "right",
      }}
      aria-label="Time remaining in this round"
    >
      {display}
    </div>
  );
}
