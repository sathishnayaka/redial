import Image from "next/image";

import type { WeatherLevel } from "@/lib/scoring";

const SCENES: Record<WeatherLevel, string> = {
  1: "/assets/level-1.webp",
  2: "/assets/level-2.webp",
  3: "/assets/level-3.webp",
  4: "/assets/level-4.webp",
};

const LEVELS: WeatherLevel[] = [1, 2, 3, 4];

export function WeatherScene({
  level,
  className,
}: {
  level: WeatherLevel;
  className?: string;
}) {
  return (
    <div className={className}>
      {LEVELS.map((l) => (
        <Image
          key={l}
          src={SCENES[l]}
          alt=""
          aria-hidden
          fill
          priority={l === 1}
          sizes="(max-width: 1024px) 100vw, 500px"
          className="object-cover transition-opacity duration-700 ease-in-out"
          style={{ opacity: l === level ? 1 : 0 }}
        />
      ))}
      <span className="sr-only">Forecast level {level} of 4</span>
    </div>
  );
}
