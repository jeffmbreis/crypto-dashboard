import { Coin } from "@/types/coin";
import { CoinCard } from "./coin-card";
import { SearchX } from "lucide-react";

interface CoinListProps {
  coins: Coin[];
}

export function CoinList({ coins }: CoinListProps) {
  if (coins.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted/50 mb-4">
          <SearchX className="h-8 w-8 text-muted-foreground" />
        </div>
        <p className="text-muted-foreground text-lg font-medium">
          No coins found
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Try adjusting your search query
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {coins.map((coin) => (
        <CoinCard key={coin.id} coin={coin} />
      ))}
    </div>
  );
}
