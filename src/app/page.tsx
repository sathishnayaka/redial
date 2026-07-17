"use client";

import { useMemo, useState } from "react";

import { GuardrailsCard } from "@/components/guardrails-card";
import { RedialCard } from "@/components/redial-card";
import { ScoreCard } from "@/components/score-card";
import { Button } from "@/components/ui/button";
import {
  OPTIMAL_SETTINGS,
  computeScore,
  type CampaignSettings,
} from "@/lib/scoring";

const DUMMY_API_URL = "https://jsonplaceholder.typicode.com/posts";

export default function Home() {
  const [settings, setSettings] = useState<CampaignSettings>(OPTIMAL_SETTINGS);
  const [submitting, setSubmitting] = useState(false);
  const result = useMemo(() => computeScore(settings), [settings]);

  const patch = <K extends keyof CampaignSettings>(
    key: K,
    value: CampaignSettings[K]
  ) => setSettings((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async () => {
    const payload = { settings, result };
    console.log("Submitting campaign:", payload);
    setSubmitting(true);
    try {
      const res = await fetch(DUMMY_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      console.log("Submit response:", data);
    } catch (error) {
      console.error("Submit failed:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-white">
      <div className="mx-auto flex w-full max-w-[1262px] flex-col">
        <header className="px-10 pt-10">
          <h1 className="text-[28px] font-bold leading-normal tracking-[-1.12px] text-foreground">
            Redial &amp; Guardrails
          </h1>
        </header>

        <div className="flex flex-col items-start gap-10 px-6 pb-10 pt-8 lg:flex-row lg:gap-[98px] lg:pb-[58px] lg:pl-10 lg:pr-[74px] lg:pt-10">
          <div className="flex w-full max-w-[560px] flex-col gap-10">
            <GuardrailsCard
              days={settings.days}
              window={settings.window}
              onDaysChange={(days) => patch("days", days)}
              onWindowChange={(window) => patch("window", window)}
            />
            <RedialCard
              redials={settings.redials}
              interval={settings.interval}
              onRedialsChange={(redials) => patch("redials", redials)}
              onIntervalChange={(interval) => patch("interval", interval)}
            />
          </div>

          <div className="w-full max-w-[500px] shrink-0 lg:w-[500px]">
            <ScoreCard result={result} />
          </div>
        </div>
      </div>

      <footer className="mt-auto flex flex-col items-end justify-center gap-6 border-t border-border bg-white px-10 py-6">
        <Button onClick={handleSubmit} disabled={submitting}>
          {submitting ? "Submitting…" : "Submit"}
        </Button>
      </footer>
    </main>
  );
}
