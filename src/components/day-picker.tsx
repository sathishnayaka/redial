import { cn } from "@/lib/utils";
import { WEEKDAYS, type Weekday } from "@/lib/scoring";

export function DayPicker({
  value,
  onChange,
}: {
  value: Weekday[];
  onChange: (days: Weekday[]) => void;
}) {
  const toggle = (day: Weekday) =>
    onChange(
      value.includes(day) ? value.filter((d) => d !== day) : [...value, day]
    );

  return (
    <div className="flex w-full gap-2">
      {WEEKDAYS.map((day) => {
        const active = value.includes(day);
        return (
          <button
            key={day}
            type="button"
            aria-pressed={active}
            onClick={() => toggle(day)}
            className={cn(
              "flex h-10 min-w-0 flex-1 items-center justify-center rounded-md border border-border px-3 text-sm font-medium tracking-[-0.28px] transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "bg-card text-foreground hover:bg-muted"
            )}
          >
            {day}
          </button>
        );
      })}
    </div>
  );
}
