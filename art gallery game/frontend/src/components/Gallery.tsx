import type { Piece } from "../types";

type Props = { pieces: Piece[] };

export default function Gallery({ pieces }: Props) {
  return (
    <section style={styles.panel} aria-label="Gallery">
      <header style={styles.header}>
        <h2 style={styles.h2}>Gallery</h2>
        <span style={{ color: "var(--text-dim)", fontSize: 13 }}>
          {pieces.length} {pieces.length === 1 ? "piece" : "pieces"}
        </span>
      </header>

      {pieces.length === 0 ? (
        <div style={styles.empty}>
          <span>The walls are bare. Generate something to hang here.</span>
        </div>
      ) : (
        <div style={styles.grid}>
          {pieces.map((p) => (
            <PieceCard key={p.id} piece={p} />
          ))}
        </div>
      )}
    </section>
  );
}

function PieceCard({ piece }: { piece: Piece }) {
  return (
    <figure style={styles.card}>
      <div style={styles.imageWrap}>
        <img src={piece.imageUrl} alt={piece.prompt} style={styles.image} loading="lazy" />
      </div>
      <figcaption style={styles.caption}>
        <span style={styles.prompt}>{piece.prompt}</span>
        <span style={styles.timestamp}>
          {new Date(piece.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </figcaption>
    </figure>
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
    gap: 16,
    minHeight: 400,
  },
  header: { display: "flex", alignItems: "baseline", justifyContent: "space-between" },
  h2: {
    margin: 0,
    fontSize: 16,
    color: "var(--text-dim)",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  empty: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "var(--text-dim)",
    border: "1px dashed var(--border)",
    borderRadius: 8,
    padding: 48,
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 16,
  },
  card: {
    margin: 0,
    background: "var(--bg-elev-2)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  imageWrap: {
    aspectRatio: "1 / 1",
    overflow: "hidden",
    background: "#000",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  caption: {
    padding: "10px 12px",
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  prompt: {
    fontSize: 13,
    lineHeight: 1.3,
    display: "-webkit-box",
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  timestamp: { fontSize: 11, color: "var(--text-dim)" },
};
