import Image from "next/image";
import basePath from "@/lib/basePath";

/**
 * OOH Butter! flat wordmark — Jana's real artwork, exported from the
 * Figma Book Design file (01 · Logo & marks, "Flat wordmark · Existing
 * vectors", node 544:158) on 13 Dec 2026. Preserve proportions and
 * original colours; do not recolour or stretch.
 */
export default function Logo({ size = "sm" }: { size?: "sm" | "lg" }) {
  // Nav/footer sit on the logo-background cream (#FFF8E8), so no blend
  // is needed there — the artwork ground matches exactly. The large
  // cover-block logo sits on lemon, where multiply drops the cream box.
  const cls = size === "lg" ? "h-24 md:h-28 w-auto mix-blend-multiply" : "h-11 md:h-12 w-auto";
  return (
    <Image
      src={`${basePath}/images/brand/ooh-butter-wordmark.png`}
      alt="Ooh Butter!"
      width={460}
      height={307}
      className={cls}
      priority
    />
  );
}

/**
 * OB! compact brand mark. Still a type-set placeholder: the real
 * monogram asset could not be downloaded (Figma MCP View-seat tool
 * limit reached 13 Dec 2026). Colours are the logo gold/blue.
 * Swap for Jana's OB! artwork when available.
 */
export function ObBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-logo-gold text-logo-blue font-display ${className}`}
      aria-hidden="true"
    >
      OB!
    </span>
  );
}
