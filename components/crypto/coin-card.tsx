import { Coin } from "@/types/coin";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import Image from "next/image";

interface CoinCardProps {
  coin: Coin;
}

export function CoinCard({ coin }: CoinCardProps) {
  const isPositive = coin.price_change_percentage_24h >= 0;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: price < 1 ? 6 : 2,
    }).format(price);
  };

  const formatPercentage = (percentage: number) => {
    return `${percentage >= 0 ? "+" : ""}${percentage.toFixed(2)}%`;
  };

  return (
    <Card className="group hover:shadow-sm hover:shadow-primary/3 transition-all duration-150 hover:-translate-y-0.5 border-border/40 bg-card/80 backdrop-blur-sm overflow-hidden">
      <CardContent className="px-4 md:px-5">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-amber-400/20 via-orange-500/20 to-rose-500/20 opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
            <Image
              src={coin.image}
              alt={coin.name}
              width={32}
              height={32}
              className="relative rounded-full ring-2 ring-border/50"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-semibold text-muted-foreground bg-muted/80 px-1.5 py-0.5 rounded-md shrink-0">
                #{coin.market_cap_rank}
              </span>
              <h3 className="font-semibold truncate">{coin.name}</h3>
            </div>
            <p className="text-sm text-muted-foreground uppercase font-medium tracking-wide">
              {coin.symbol}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-bold text-lg tabular-nums">
              {formatPrice(coin.current_price)}
            </p>
            <div
              className={`inline-flex items-center gap-1 text-sm font-semibold px-2 py-0.5 rounded-md ${
                isPositive
                  ? "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
                  : "text-rose-600 dark:text-rose-400 bg-rose-500/10"
              }`}
            >
              {isPositive ? (
                <TrendingUp className="h-3.5 w-3.5" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5" />
              )}
              <span className="tabular-nums">
                {formatPercentage(coin.price_change_percentage_24h)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
