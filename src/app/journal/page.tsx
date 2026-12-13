import Image from "next/image";
import Link from "next/link";
import basePath from "@/lib/basePath";
import { posts, categories } from "@/lib/posts";
import { StripePanel } from "@/components/Illustration";

export const metadata = { title: "Journal — Ooh Butter!" };

export default function Journal() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="flex items-start justify-between gap-8">
        <div>
      <h1 className="font-display text-6xl text-deep-olive">The journal</h1>
      <p className="mt-4 text-lg max-w-2xl">
        The companion to the book, not the book itself — new recipes that
        aren&apos;t in its pages, hosting rituals, pantry staples, and
        whatever the season is asking to be cooked. One post a week.
      </p>
        </div>
        <StripePanel variant="lemon" className="hidden sm:block w-36 md:w-44 shrink-0 rounded-2xl rotate-2 shadow-sm" />
      </div>
      <div className="stripe-break-gold my-10 rounded-full" />

      {/* Reader-facing categories */}
      <div className="flex flex-wrap gap-3">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`#${c.slug}`}
            className={`${c.colour} ${c.ink} text-sm font-semibold px-5 py-2.5 rounded-full hover:-translate-y-0.5 transition-transform`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {categories.map((c) => {
        const inCategory = posts.filter((p) => p.category === c.name);
        return (
          <div key={c.slug} id={c.slug} className="mt-16 scroll-mt-28">
            <h2 className="font-display text-4xl text-deep-olive">{c.name}</h2>
            <p className="mt-2 text-base">{c.sell}</p>
            {inCategory.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-8 mt-8">
                {inCategory.map((p) => (
                  <Link key={p.slug} href={`/journal/${p.slug}`} className="group bg-white/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <Image src={`${basePath}${p.hero}`} alt={p.heroAlt} width={800} height={533} className="object-cover w-full aspect-[3/2] group-hover:scale-[1.02] transition-transform" />
                    <div className="p-6">
                      <p className="text-xs font-semibold tracking-[0.18em] text-olive uppercase">{p.category}</p>
                      <h3 className="font-semibold text-lg mt-2 leading-snug">{p.title}</h3>
                      <p className="text-sm mt-2 line-clamp-3">{p.standfirst}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-base italic">First posts coming soon — join the table and they&apos;ll land in your inbox.</p>
            )}
          </div>
        );
      })}
    </section>
  );
}
