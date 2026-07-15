import { Slider } from "@/components/ui/slider";

export function TickSlider({
  value,
  onValueChange,
  min,
  max,
  step = 1,
  minStepsBetweenValues,
  ticks,
}: {
  value: number[];
  onValueChange: (value: number[]) => void;
  min: number;
  max: number;
  step?: number;
  minStepsBetweenValues?: number;
  ticks: string[];
}) {
  return (
    <div className="flex w-full flex-col gap-5">
      <Slider
        value={value}
        onValueChange={(next) =>
          onValueChange(Array.isArray(next) ? next : [next])
        }
        min={min}
        max={max}
        step={step}
        minStepsBetweenValues={minStepsBetweenValues}
      />
      <div className="flex w-full justify-between text-sm font-medium tracking-[-0.28px] text-muted-foreground">
        {ticks.map((tick) => (
          <span key={tick}>{tick}</span>
        ))}
      </div>
    </div>
  );
}
