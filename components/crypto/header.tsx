import { Coins } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="border-b border-border/50 bg-card/70 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 shadow-md shadow-orange-500/20 dark:shadow-orange-500/10">
            <Coins className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Crypto Dashboard</h1>
            <p className="text-[10px] text-muted-foreground leading-none">
              Real-time market data
            </p>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
