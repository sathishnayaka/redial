import { cn } from "@/lib/utils";

export function Panel({
  title,
  contentClassName,
  children,
}: {
  title: string;
  contentClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="w-full overflow-hidden rounded-2xl bg-muted">
      <div className="flex items-center gap-1 px-6 py-2.5">
        <h2 className="text-sm font-semibold tracking-[-0.28px] text-foreground">
          {title}
        </h2>
      </div>
      <div
        className={cn(
          "flex w-full flex-col items-start rounded-2xl border bg-card p-6",
          contentClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function Field({
  label,
  gap = "gap-3",
  children,
}: {
  label: string;
  gap?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex w-full flex-col", gap)}>
      <span className="text-sm font-semibold tracking-[-0.28px] text-foreground">
        {label}
      </span>
      {children}
    </div>
  );
}
