import { Header } from "@/components/crypto/header"
import { CoinDashboard } from "@/components/crypto/coin-dashboard"
import { fetchTopCoins } from "@/lib/services/coingecko"

export default async function Home() {
  const coins = await fetchTopCoins()

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/50 dark:to-muted/20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(251,146,60,0.12),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(251,146,60,0.08),transparent)]" />
      <div className="relative">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="mb-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Top 10 Cryptocurrencies
            </h2>
            <p className="text-muted-foreground">
              Live prices updated every minute
            </p>
          </div>
          <CoinDashboard initialCoins={coins} />
        </main>
      </div>
    </div>
  )
}
