import { DayPicker } from "@/components/day-picker";
import { Field, Panel } from "@/components/panel";
import { TickSlider } from "@/components/tick-slider";
import {
  WINDOW_MAX_HOUR,
  WINDOW_MIN_HOUR,
  type CampaignSettings,
  type Weekday,
} from "@/lib/scoring";

const WINDOW_TICKS = ["8 AM", "11 AM", "2 PM", "5 PM", "9 PM"];

export function GuardrailsCard({
  days,
  window,
  onDaysChange,
  onWindowChange,
}: {
  days: Weekday[];
  window: CampaignSettings["window"];
  onDaysChange: (days: Weekday[]) => void;
  onWindowChange: (window: [number, number]) => void;
}) {
  return (
    <Panel title="Guardrails" contentClassName="gap-12">
      <Field label="Calling days" gap="gap-3">
        <DayPicker value={days} onChange={onDaysChange} />
      </Field>

      <Field label="Calling window" gap="gap-6">
        <TickSlider
          value={window}
          onValueChange={([start, end]) => onWindowChange([start, end])}
          min={WINDOW_MIN_HOUR}
          max={WINDOW_MAX_HOUR}
          step={1}
          minStepsBetweenValues={1}
          ticks={WINDOW_TICKS}
        />
      </Field>
    </Panel>
  );
}
