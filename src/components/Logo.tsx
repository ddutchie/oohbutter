/**
 * OOH Butter! wordmark, set in type until Jana's logo files are supplied.
 * Swap this component for the real logo asset when available.
 */
export default function Logo({ size = "sm" }: { size?: "sm" | "lg" }) {
  const cls = size === "lg" ? "text-6xl md:text-7xl" : "text-2xl md:text-3xl";
  return (
    <span className={`font-display leading-none whitespace-nowrap ${cls}`} aria-label="Ooh Butter!">
      <span className="text-butter-blue">OOH</span>{" "}
      <span className="text-butter-gold">Butter!</span>
    </span>
  );
}

export function ObBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-butter-gold text-butter-blue font-display ${className}`}
      aria-hidden="true"
    >
      OB!
    </span>
  );
}
