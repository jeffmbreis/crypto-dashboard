"use client";

import { useState, useMemo, useEffect, useCallback, useTransition } from "react";
import { Coin, SortOption } from "@/types/coin";
import { SearchInput } from "./search-input";
import { SortControls } from "./sort-controls";
import { CoinList } from "./coin-list";
import { RefreshCw, CheckCircle2, XCircle } from "lucide-react";

interface CoinDashboardProps {
  initialCoins: Coin[];
}

const REFRESH_INTERVAL = 60;

export function CoinDashboard({ initialCoins }: CoinDashboardProps) {
  const [coins, setCoins] = useState<Coin[]>(initialCoins);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("market_cap");
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [countdown, setCountdown] = useState(REFRESH_INTERVAL);
  const [lastStatus, setLastStatus] = useState<"success" | "error" | null>(null);
  const [, startTransition] = useTransition();

  const fetchCoins = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch("/api/coins");
      if (response.ok) {
        const newCoins: Coin[] = await response.json();
        startTransition(() => {
          setCoins(newCoins);
          setLastStatus("success");
        });
      } else {
        setLastStatus("error");
      }
    } catch {
      setLastStatus("error");
    } finally {
      setIsRefreshing(false);
      setLastUpdated(new Date());
      setCountdown(REFRESH_INTERVAL);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(fetchCoins, REFRESH_INTERVAL * 1000);
    return () => clearInterval(interval);
  }, [fetchCoins]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : REFRESH_INTERVAL));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredAndSortedCoins = useMemo(() => {
    let result = [...coins];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (coin) =>
          coin.name.toLowerCase().includes(query) ||
          coin.symbol.toLowerCase().includes(query)
      );
    }

    switch (sortOption) {
      case "price_asc":
        result.sort((a, b) => a.current_price - b.current_price);
        break;
      case "price_desc":
        result.sort((a, b) => b.current_price - a.current_price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "market_cap":
      default:
        result.sort((a, b) => a.market_cap_rank - b.market_cap_rank);
        break;
    }

    return result;
  }, [coins, searchQuery, sortOption]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchInput value={searchQuery} onChange={setSearchQuery} />
        </div>
        <SortControls value={sortOption} onChange={setSortOption} />
      </div>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {isRefreshing ? (
          <RefreshCw className="h-3.5 w-3.5 animate-spin text-primary" />
        ) : lastStatus === "success" ? (
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
        ) : lastStatus === "error" ? (
          <XCircle className="h-3.5 w-3.5 text-rose-500" />
        ) : (
          <RefreshCw className="h-3.5 w-3.5" />
        )}
        <span>
          Updated: {formatTime(lastUpdated)} · Next: {countdown}s
        </span>
      </div>
      <CoinList coins={filteredAndSortedCoins} />
    </div>
  );
}
