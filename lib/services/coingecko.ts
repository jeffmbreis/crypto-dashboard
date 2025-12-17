import { Coin } from "@/types/coin"

const COINGECKO_API_URL = "https://api.coingecko.com/api/v3"

export async function fetchTopCoins(): Promise<Coin[]> {
  const response = await fetch(
    `${COINGECKO_API_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false`,
    {
      next: { revalidate: 60 },
    }
  )

  if (!response.ok) {
    throw new Error("Failed to fetch coins data")
  }

  return response.json()
}

