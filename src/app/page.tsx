import Image from "next/image";
import Link from "next/link";
import basePath from "@/lib/basePath";
import { posts, tables } from "@/lib/posts";
import NewsletterForm from "@/components/NewsletterForm";
import Logo, { ObBadge } from "@/components/Logo";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-display text-6xl md:text-7xl text-butter-blue leading-[0.92]">
            Good food.<br />Brighter days.
          </h1>
          <p className="mt-6 text-lg leading-relaxed">
            I&apos;m Imke Bekker — chef, teacher, and firm believer that a set
            table can turn an ordinary Tuesday into something worth
            remembering. Ooh Butter is my cookbook and journal of complete
            tables: menus planned calmly, cooked generously, and made to be
            shared.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/journal" className="bg-butter-blue text-cream font-semibold px-7 py-3.5 rounded-full hover:bg-butter-gold hover:text-charcoal transition-colors">
              Start with the journal
            </Link>
            <Link href="#the-book" className="border-2 border-butter-blue text-butter-blue font-semibold px-7 py-3.5 rounded-full hover:bg-butter-blue hover:text-cream transition-colors">
              Meet the book
            </Link>
          </div>
        </div>
        <div className="relative">
          {/* Pattern edge placeholder: Jana's lemon & blue pattern slots in here */}
          <div className="absolute -inset-3 rounded-[2rem] bg-butter-gold/40 rotate-1" aria-hidden="true" />
          <Image
            src={`${basePath}/images/journal/table-hero.webp`}
            alt="A long table set for a Mediterranean lunch — focaccia, dips, salads and a whole chicken, lemons scattered down the middle."
            width={1600} height={1067}
            className="relative rounded-[2rem] object-cover w-full h-full"
            priority
          />
        </div>
      </section>
      <div className="stripe-break" />

      {/* Welcome */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="font-display text-5xl text-butter-blue">Hosting, without the panic.</h2>
        <p className="mt-6 text-lg leading-relaxed">
          Most cookbooks hand you recipes and leave you alone with the timing.
          This one hands you the whole table — the menu, the grocery list, the
          work order — so the heavy cooking is finished, the counters are
          wiped, and when the doorbell rings, you&apos;re a host again, not a
          short-order cook.
        </p>
        <p className="mt-4 text-lg leading-relaxed">
          Classical technique, made approachable. Seasonal abundance. And
          butter, of course — friends laugh when I reach for it, because the
          concept of a &ldquo;recommended amount&rdquo; has never quite
          applied in my kitchen.
        </p>
        <p className="font-display text-4xl text-tomato mt-10 leading-[1.2]">
          &ldquo;Butter adds richness, warmth, and joy.&rdquo;
        </p>
      </section>

      {/* The book */}
      <section id="the-book" className="bg-oat/60 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <div className="bg-butter-gold rounded-[2rem] p-10 md:p-14 text-center rotate-[-1deg]">
            {/* Cover placeholder until Jana's cover file is supplied */}
            <div className="flex justify-center"><Logo size="lg" /></div>
            <h3 className="font-display text-6xl mt-6 leading-tight">The art<br />of hosting</h3>
            <p className="tracking-[0.25em] text-xs font-semibold mt-6">SIMPLE PLEASURES<br />MADE TO SHARE</p>
            <p className="mt-8 text-sm font-medium">Vol 1 · Coming soon</p>
          </div>
          <div>
            <h2 className="font-display text-5xl text-butter-blue">The art of hosting</h2>
            <p className="mt-4 text-lg">
              Seven tables, each a complete menu with its own mood, season,
              and plan. Recipes, rituals, and thoughtful details for
              meaningful moments together.
            </p>
            <ul className="mt-8 space-y-4">
              {tables.map((t) => (
                <li key={t.name} className="border-b border-charcoal/10 pb-3">
                  <span className="font-semibold">{t.name}</span>
                  <span className="block text-sm mt-0.5">{t.sell}</span>
                </li>
              ))}
              <li className="text-sm italic pt-1">
                Plus the foundations: how to plan a menu, set a work order,
                and equip a kitchen that works.
              </li>
            </ul>
            <Link href="#join-the-table" className="inline-block mt-8 bg-butter-blue text-cream font-semibold px-7 py-3.5 rounded-full hover:bg-butter-gold hover:text-charcoal transition-colors">
              Join the list for launch news
            </Link>
          </div>
        </div>
      </section>

      {/* From the journal */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="stripe-break-gold mb-12 rounded-full" />
        <h2 className="font-display text-5xl text-butter-blue">From the journal</h2>
        <p className="mt-3 text-lg">A recipe, a table, or a hosting ritual every week — the book, one gathering at a time.</p>
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {posts.map((p) => (
            <Link key={p.slug} href={`/journal/${p.slug}`} className="group bg-white/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <Image src={`${basePath}${p.hero}`} alt={p.heroAlt} width={800} height={533} className="object-cover w-full aspect-[3/2] group-hover:scale-[1.02] transition-transform" />
              <div className="p-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-butter-blue uppercase">{p.category}</p>
                <h3 className="font-semibold text-lg mt-2 leading-snug">{p.title}</h3>
                <p className="text-sm mt-2 line-clamp-3">{p.standfirst}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Choose your table */}
      <section id="the-tables" className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="font-display text-5xl text-butter-blue">Choose your table</h2>
        <p className="mt-3 text-lg">Every post belongs to a table. Start with the gathering you want to have; the menu will follow.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-10">
          {tables.map((t) => (
            <Link key={t.name} href="/journal" className={`${t.colour} ${"ink" in t ? t.ink : "text-cream"} rounded-3xl p-6 min-h-44 flex flex-col justify-end hover:-translate-y-1 transition-transform`}>
              <span className="font-display text-3xl leading-tight">{t.name}</span>
              <span className="text-sm mt-2 opacity-90">{t.sell}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="bg-oat/60 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <Image
            src={`${basePath}/images/optimised/imke_portrait.webp`}
            alt="Imke Bekker, founder and head chef of Ooh Butter"
            width={900} height={1100}
            className="rounded-[2rem] object-cover w-full max-h-[560px]"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-tomato uppercase">West Africa · South Africa · Canada</p>
            <h2 className="font-display text-5xl text-butter-blue mt-3">Hello, I&apos;m Imke.</h2>
            <p className="mt-5 text-lg leading-relaxed">
              I love to eat, but even more than that, I love putting on an
              apron, pulling out my favourite knives, and setting the stage
              for a day — or five stolen minutes — in front of the stove.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              I trained at Le Cordon Bleu, cooked in kitchens all over the
              world, and learned how to turn unfamiliar places into home. A
              dash of cinnamon still carries me back to rainy Cape Town
              winters, eating warm cinnamon-and-sugar pancakes beside the
              fireplace.
            </p>
            <Link href="/about" className="inline-block mt-6 font-semibold text-butter-blue hover:text-tomato">
              More about me →
            </Link>
          </div>
        </div>
      </section>

      {/* Work with me */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="font-display text-5xl text-butter-blue">Work with me</h2>
        <p className="mt-5 text-lg leading-relaxed">
          I teach, and occasionally I cook for other people&apos;s tables —
          private dinners, small celebrations, a menu built around your
          people. If that sounds like your kind of gathering, tell me about it.
        </p>
        <Link href="/work-with-me" className="inline-block mt-7 border-2 border-butter-blue text-butter-blue font-semibold px-7 py-3.5 rounded-full hover:bg-butter-blue hover:text-cream transition-colors">
          Enquire
        </Link>
      </section>

      {/* Newsletter */}
      <section id="join-the-table" className="bg-butter-blue text-cream py-20">
        <div className="max-w-3xl mx-auto px-6 text-center flex flex-col items-center">
          <ObBadge className="w-16 h-16 text-3xl" />
          <h2 className="font-display text-6xl text-butter-gold mt-6">Join the table</h2>
          <p className="mt-4 text-lg max-w-xl">
            One letter a week: the new journal post, what I&apos;m cooking,
            and first word when the book is ready. No noise — just good food
            and a plan for the weekend.
          </p>
          <div className="mt-8 w-full flex justify-center">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
