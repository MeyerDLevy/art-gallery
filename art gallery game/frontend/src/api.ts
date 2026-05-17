import type { Piece } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE ?? "/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`${res.status} ${res.statusText}${body ? `: ${body}` : ""}`);
  }
  return (await res.json()) as T;
}

export async function pingHealth(): Promise<{ status: string }> {
  return request<{ status: string }>("/health");
}

type GenerateApiResponse = {
  id: string;
  prompt: string;
  image_url: string;
  created_at: string;
};

export async function generatePiece(prompt: string): Promise<Piece> {
  const data = await request<GenerateApiResponse>("/generate", {
    method: "POST",
    body: JSON.stringify({ prompt }),
  });
  return {
    id: data.id,
    prompt: data.prompt,
    imageUrl: data.image_url,
    createdAt: data.created_at,
  };
}
