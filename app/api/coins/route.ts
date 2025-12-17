import { NextResponse } from "next/server";
import { Coin } from "@/types/coin";

const COINGECKO_API_URL = "https://api.coingecko.com/api/v3";

export async function GET() {
  try {
    const response = await fetch(
      `${COINGECKO_API_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch coins data");
    }

    const coins: Coin[] = await response.json();
    return NextResponse.json(coins);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch coins" },
      { status: 500 }
    );
  }
}

