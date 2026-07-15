import { Sparkles } from "lucide-react";

import { WeatherScene } from "@/components/weather-scene";
import { cn } from "@/lib/utils";
import type { ScoreResult } from "@/lib/scoring";

const PENALTY_ROWS: {
  label: string;
  key: keyof ScoreResult["penalties"];
}[] = [
  { label: "Calling days penalty", key: "days" },
  { label: "Calling window penalty", key: "window" },
  { label: "Redial count penalty", key: "redials" },
  { label: "Redial interval penalty", key: "interval" },
];

export function ScoreCard({ result }: { result: ScoreResult }) {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-3xl border bg-card pb-6">
      <div className="relative aspect-[500/364] w-full overflow-hidden">
        <WeatherScene level={result.level} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-6xl font-bold leading-none tracking-tight text-white tabular-nums">
            {result.score}
          </span>
          <span className="mt-3 text-center text-sm font-semibold leading-normal tracking-[-0.28px] text-white">
            Campaign score
          </span>
        </div>
      </div>

      {result.level >= 3 && (
        <div className="flex items-start gap-2 bg-[#eef3ff] px-6 py-4">
          <Sparkles className="mt-0.5 size-4 shrink-0 fill-[#2f56d9] text-[#2f56d9]" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold leading-normal tracking-[-0.28px] text-[#2f56d9]">
              Your settings are not optimized!
            </p>
            <p className="text-sm leading-snug text-foreground">
              Your settings may slow down your calling operations and campaign
              completion. We recommend fixing your settings.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col">
        {PENALTY_ROWS.map(({ label, key }) => {
          const value = result.penalties[key];
          return (
            <div
              key={key}
              className="flex items-center justify-between border-b border-muted px-6 py-4"
            >
              <span className="text-sm font-semibold leading-normal tracking-[-0.28px] text-muted-foreground">
                {label}
              </span>
              <span
                className={cn(
                  "text-sm font-semibold tabular-nums leading-normal tracking-[-0.28px] transition-colors",
                  value === 0 ? "text-positive" : "text-rose-600"
                )}
              >
                {value}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
