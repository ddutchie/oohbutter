import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import basePath from "@/lib/basePath";
import { posts } from "@/lib/posts";
import NewsletterForm from "@/components/NewsletterForm";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== slug);

  return (
    <article className="max-w-3xl mx-auto px-6 py-14">
      <p className="text-xs font-semibold tracking-[0.2em] text-butter-blue uppercase">{post.category}</p>
      <h1 className="font-display text-5xl md:text-6xl text-butter-blue leading-tight mt-3">{post.title}</h1>
      <p className="text-xl mt-5 leading-relaxed">{post.standfirst}</p>
      <Image
        src={`${basePath}${post.hero}`}
        alt={post.heroAlt}
        width={1600} height={1067}
        className="rounded-[2rem] object-cover w-full mt-10"
        priority
      />
      <div className="mt-10 space-y-5 text-lg leading-relaxed">
        {post.body.map((para, i) =>
          para.startsWith("## ") ? (
            <h2 key={i} className="font-display text-4xl text-butter-blue pt-4">{para.slice(3)}</h2>
          ) : (
            <p key={i}>{para}</p>
          )
        )}
      </div>

      {post.images && (
        <div className="grid sm:grid-cols-3 gap-4 mt-10">
          {post.images.map((im) => (
            <Image key={im.src} src={`${basePath}${im.src}`} alt={im.alt} width={800} height={533} className="rounded-3xl object-cover w-full aspect-[3/2]" />
          ))}
        </div>
      )}

      {post.recipe && (
        <section className="bg-oat/70 rounded-[2rem] p-8 md:p-10 mt-12">
          <h2 className="font-display text-4xl text-butter-blue">{post.recipe.title}</h2>
          <p className="italic mt-2">{post.recipe.sell}</p>
          <p className="text-sm font-medium mt-4 border-y border-charcoal/15 py-3">{post.recipe.meta}</p>
          {post.recipe.groups.map((g) => (
            <div key={g.name} className="mt-6">
              <h3 className="font-semibold">{g.name}</h3>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                {g.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </div>
          ))}
          <h3 className="font-semibold mt-8">Method</h3>
          <ol className="mt-3 space-y-4">
            {post.recipe.method.map((m, i) => (
              <li key={m.step}>
                <span className="font-semibold">{i + 1}. {m.step}:</span> {m.text}
              </li>
            ))}
          </ol>
          <h3 className="font-semibold mt-8">Chef Notes</h3>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            {post.recipe.notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2 className="font-display text-4xl text-butter-blue">On the table</h2>
        <p className="text-lg leading-relaxed mt-3">{post.onTheTable}</p>
        <p className="font-display text-4xl text-tomato mt-8">{post.closing}</p>
      </section>

      <section className="bg-butter-blue text-cream rounded-[2rem] p-8 md:p-10 mt-14">
        <h2 className="font-display text-5xl text-butter-gold">Join the table</h2>
        <p className="mt-3">One letter a week: the new journal post, what I&apos;m cooking, and first word when the book is ready.</p>
        <div className="mt-6"><NewsletterForm /></div>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-4xl text-butter-blue">More from the journal</h2>
        <div className="grid sm:grid-cols-2 gap-6 mt-6">
          {related.map((p) => (
            <Link key={p.slug} href={`/journal/${p.slug}`} className="group bg-white/60 rounded-3xl overflow-hidden shadow-sm">
              <Image src={`${basePath}${p.hero}`} alt={p.heroAlt} width={800} height={533} className="object-cover w-full aspect-[3/2]" />
              <div className="p-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-butter-blue uppercase">{p.category}</p>
                <h3 className="font-semibold mt-1.5 leading-snug">{p.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
