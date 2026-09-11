import { cn } from "@/lib/utils";

export default function Eyebrow({
  children,
  light,
  className,
}: {
  children: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-bold tracking-[0.2em] uppercase",
        light ? "text-[var(--blue-light)]" : "text-[var(--primary-blue)]",
        className
      )}
    >
      {children}
    </span>
  );
}
