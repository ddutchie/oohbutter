import Image from "next/image";
import basePath from "@/lib/basePath";

/* Jana's blue-and-cream stripe pattern panels (Book Design → Pattern),
   chosen by Imke 13 Dec 2026. Full-size exports supplied by Jana
   16 Dec 2026 (1140×1600 panels; artwork is not vector, so no SVG).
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
      width={1140}
      height={1600}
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
   lemon-on-stripes) — accents only; full-size exports from Jana,
   16 Dec 2026. */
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
      width={1748}
      height={1709}
      className={className}
    />
  );
}

/* Full panel backdrop: the lemon/rosé and tomato/bread panels are two
   halves of one illustration (Jana, 16 Dec 2026), joined at the seam.
   Trialled behind the homepage Welcome section with the text held on a
   cream card, so body copy never sits directly on the artwork. */
export function PanelBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        backgroundImage: `url(${basePath}/images/illustration/panel-backdrop.webp)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
  );
}
