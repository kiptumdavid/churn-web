import { PredictRequest, PredictResponse } from "./types";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export async function predictChurn(payload: PredictRequest): Promise<PredictResponse> {
  // Call our own Next.js API route, which proxies to the R backend
  const res = await fetch("/api/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.statusText}`);
  }

  return res.json();
}

