import { NextResponse } from "next/server";
import { tmdb, type MovieResponse } from "@/lib/tmdb";

export async function GET() {
  try {
    const data = await tmdb<MovieResponse>("/trending/movie/week", { language: "pt-BR" });
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "UNKNOWN_ERROR";
    const status = message === "TMDB_NOT_CONFIGURED" ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
