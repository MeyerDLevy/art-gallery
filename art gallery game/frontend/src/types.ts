export type Piece = {
  id: string;
  prompt: string;
  imageUrl: string;
  createdAt: string;
};

export type HealthStatus = "checking" | "ok" | "error";
