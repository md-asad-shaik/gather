import { cn } from "@/lib/cn";

type Tone = "neutral" | "accent" | "good" | "danger";

const tones: Record<Tone, string> = {
  neutral: "bg-ink/5 text-ink",
  accent: "bg-accent-soft text-accent",
  good: "bg-[#e5f5ef] text-good",
  danger: "bg-[#fdeceb] text-danger",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
