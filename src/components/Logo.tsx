import Image from "next/image";
import basePath from "@/lib/basePath";

/**
 * OOH Butter! flat wordmark — Jana's real artwork, exported from the
 * Figma Book Design file (01 · Logo & marks, "Flat wordmark · Existing
 * vectors", node 544:158) on 13 Dec 2026. Preserve proportions and
 * original colours; do not recolour or stretch.
 */
export default function Logo({ size = "sm" }: { size?: "sm" | "lg" }) {
  // Nav/footer sit on the logo-background cream (#FFF8E8), so the PNG's
  // cream ground matches exactly there. The large cover-block logo sits
  // in a cream box with a lemon border (Imke's choice, 13 Dec 2026) and
  // uses the transparent SVG — no blend mode, original blue/gold
  // unchanged, "Butter!" clearly readable. (The SVG export's paths
  // were vertically flipped; a flip transform on its group corrects it.)
  if (size === "lg") {
    return (
      <Image
        src={`${basePath}/images/brand/ooh-butter-wordmark.svg`}
        alt="Ooh Butter!"
        width={425}
        height={293}
        className="h-24 md:h-28 w-auto"
        priority
      />
    );
  }
  return (
    <Image
      src={`${basePath}/images/brand/ooh-butter-wordmark.png`}
      alt="Ooh Butter!"
      width={460}
      height={307}
      className="h-11 md:h-12 w-auto"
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
