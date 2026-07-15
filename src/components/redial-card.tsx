import { Field, Panel } from "@/components/panel";
import { SegmentedControl } from "@/components/segmented-control";
import { TickSlider } from "@/components/tick-slider";
import {
  INTERVAL_OPTIONS,
  REDIAL_MAX,
  REDIAL_MIN,
  type IntervalHours,
} from "@/lib/scoring";

const REDIAL_TICKS = ["0", "2", "4", "6", "8", "10"];

const INTERVAL_SEGMENTS = INTERVAL_OPTIONS.map((hours) => ({
  value: hours,
  label: `${hours} hours`,
}));

export function RedialCard({
  redials,
  interval,
  onRedialsChange,
  onIntervalChange,
}: {
  redials: number;
  interval: IntervalHours;
  onRedialsChange: (redials: number) => void;
  onIntervalChange: (interval: IntervalHours) => void;
}) {
  return (
    <Panel title="Redial" contentClassName="gap-10">
      <Field label="Redial count" gap="gap-6">
        <TickSlider
          value={[redials]}
          onValueChange={([next]) => onRedialsChange(next)}
          min={REDIAL_MIN}
          max={REDIAL_MAX}
          step={1}
          ticks={REDIAL_TICKS}
        />
      </Field>

      <Field label="Redial interval" gap="gap-3">
        <SegmentedControl
          options={INTERVAL_SEGMENTS}
          value={interval}
          onChange={(value) => onIntervalChange(value as IntervalHours)}
        />
      </Field>
    </Panel>
  );
}
