import Image from "next/image";
import basePath from "@/lib/basePath";

/* Jana's blue-and-cream stripe pattern panels (Book Design → Pattern),
   chosen by Imke 13 Dec 2026. Interim source: cropped from Imke's Figma
   screenshot because the Figma MCP View-seat limit blocks asset export —
   replace with Jana's exported files when available (same filenames).
   Brand guidance (04 · Pattern & illustration): generous section breaks /
   endpapers and margins only; never under body text. */

export function StripePanel({
  variant,
  className = "",
}: {
  variant: "lemon" | "tomato";
  className?: string;
}) {
  const src =
    variant === "lemon"
      ? "/images/illustration/stripe-lemon-rose.webp"
      : "/images/illustration/stripe-tomato-bread.webp";
  return (
    <Image
      src={`${basePath}${src}`}
      alt=""
      aria-hidden="true"
      width={908}
      height={1270}
      className={className}
    />
  );
}

/* Endpaper strip: both panels side by side, repeated across the width. */
export function IllustrationStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`flex overflow-hidden ${className}`} aria-hidden="true">
      {["lemon", "tomato", "lemon", "tomato", "lemon", "tomato"].map(
        (v, i) => (
          <StripePanel
            key={i}
            variant={v as "lemon" | "tomato"}
            className="h-24 md:h-32 w-auto flex-1 object-cover object-center"
          />
        ),
      )}
    </div>
  );
}

/* Small Pattern-board tiles (blue-and-white stripes, tomato gingham,
   lemon-on-stripes) — accents only; screenshot crops are low resolution
   until Jana's exports replace them. */
export function PatternTile({
  name,
  className = "",
}: {
  name: "blue-stripes" | "tomato-gingham" | "lemon-stripes";
  className?: string;
}) {
  return (
    <Image
      src={`${basePath}/images/illustration/${name}.webp`}
      alt=""
      aria-hidden="true"
      width={546}
      height={540}
      className={className}
    />
  );
}
