import { cn } from "@/lib/utils";

// Both layers tile vertically. Moving one tile keeps the loop seamless.
const layers = [
  { positions: [0, 151, 50, 201, 100, 251], duration: 5 },
  { positions: [75, 226, 125, 276, 25, 176], duration: 8 },
];

export function FallingPattern({ color, className }: { color: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("overflow-hidden pointer-events-none", className)}
      style={{
        maskImage: "radial-gradient(circle, black 2px, transparent 2px)",
        maskSize: "8px 8px",
      }}
    >
      {layers.map(({ positions, duration }) => (
        <div
          key={duration}
          className="falling-layer absolute inset-x-0 -top-[300px] bottom-0"
          style={{
            backgroundImage: positions.map((x, i) =>
              `radial-gradient(22px 86px at ${x + 8}px ${90 + (i * 73) % 120}px, ${color}, transparent)`
            ).join(","),
            backgroundSize: "300px 300px",
            animationDuration: duration + "s",
          }}
        />
      ))}
    </div>
  );
}
