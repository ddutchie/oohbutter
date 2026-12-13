import Image from "next/image";
import Link from "next/link";
import basePath from "@/lib/basePath";
import { posts } from "@/lib/posts";

export const metadata = { title: "Journal — Ooh Butter!" };

export default function Journal() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="font-display text-6xl text-butter-blue">The journal</h1>
      <p className="mt-4 text-lg max-w-2xl">
        The book, one gathering at a time — a recipe, a table, or a hosting
        ritual every week.
      </p>
      <div className="stripe-break-gold my-10 rounded-full" />
      <div className="grid md:grid-cols-3 gap-8">
        {posts.map((p) => (
          <Link key={p.slug} href={`/journal/${p.slug}`} className="group bg-white/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <Image src={`${basePath}${p.hero}`} alt={p.heroAlt} width={800} height={533} className="object-cover w-full aspect-[3/2] group-hover:scale-[1.02] transition-transform" />
            <div className="p-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-butter-blue uppercase">{p.category}</p>
              <h2 className="font-semibold text-lg mt-2 leading-snug">{p.title}</h2>
              <p className="text-sm mt-2 line-clamp-3">{p.standfirst}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
