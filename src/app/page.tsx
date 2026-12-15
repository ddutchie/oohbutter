import Image from "next/image";
import Link from "next/link";
import basePath from "@/lib/basePath";
import { posts, teaserTables, categories } from "@/lib/posts";
import NewsletterForm from "@/components/NewsletterForm";
import FridgeNote from "@/components/FridgeNote";
import Logo, { ObBadge } from "@/components/Logo";
import { StripePanel, PatternTile } from "@/components/Illustration";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-display text-6xl md:text-7xl text-deep-olive leading-[0.92]">
            Good food.<br />Brighter days.
          </h1>
          <p className="mt-6 text-lg leading-relaxed">
            I&apos;m Imke — chef, teacher, and firm believer that a
            thoughtfully set table can turn an ordinary evening into
            something unforgettable. Ooh Butter is where I share practical
            culinary guidance and modern hosting etiquette to help you feel
            at ease in the kitchen and at the table. Whether you are learning
            to cook from scratch, planning your first dinner party menu, or
            trying to master the prep and timing so you can actually enjoy
            your own guests, you&apos;re in the right place.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/journal" className="bg-lemon text-deep-olive font-semibold px-7 py-3.5 rounded-full hover:bg-olive hover:text-cream transition-colors">
              Start with the journal
            </Link>
            <Link href="#the-book" className="border-2 border-olive text-olive font-semibold px-7 py-3.5 rounded-full hover:bg-olive hover:text-cream transition-colors">
              Meet the book
            </Link>
          </div>
        </div>
        <div className="relative">
          {/* Jana's stripe pattern panel peeking out behind the photo */}
          <StripePanel variant="tomato" className="absolute -right-4 -bottom-6 w-36 md:w-44 rounded-2xl rotate-3 shadow-md" />
          <Image
            src={`${basePath}/images/journal/hero-table-toast.webp`}
            alt="Friends toasting with pink drinks over a garden table laden with roast chicken, caprese salad and roasted vegetables."
            width={1206} height={804}
            className="relative rounded-[2rem] object-cover w-full h-full"
            priority
          />
        </div>
      </section>
      <div className="stripe-break" />

      {/* Welcome */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1fr_auto_1fr] gap-10 items-center">
        <StripePanel variant="lemon" className="hidden lg:block w-44 justify-self-start rounded-2xl -rotate-2 shadow-sm" />
        <div className="max-w-3xl text-center">
        <p className="text-xs font-semibold tracking-[0.25em] text-tomato uppercase">The Ooh Butter Cookbook — Coming Soon</p>
        <h2 className="font-display text-5xl text-deep-olive mt-3">Hosting, without the panic.</h2>
        <p className="mt-6 text-lg leading-relaxed">
          Most cookbooks hand you recipes and leave you alone with the timing.
          This one hands you the whole table — the curated menus, the
          consolidated grocery lists, and the step-by-step prep order — so the
          heavy cooking is finished, the counters are wiped, and when the
          doorbell rings, you&apos;re a host again, not a short-order cook.
        </p>
        <p className="mt-4 text-lg leading-relaxed">
          Inside, you&apos;ll find classical technique made approachable, a
          love for seasonal abundance, and plenty of butter, of course.
          Friends laugh when I reach for it, because the concept of a
          &ldquo;recommended amount&rdquo; has never quite applied in my
          kitchen — after all, butter adds richness, warmth, and joy.
        </p>
        </div>
        <StripePanel variant="tomato" className="hidden lg:block w-44 justify-self-end rounded-2xl rotate-2 shadow-sm" />
      </section>

      {/* The book */}
      <section id="the-book" className="bg-petal/35 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <div className="bg-cream border-[10px] border-lemon rounded-[2rem] p-10 md:p-14 text-center rotate-[-1deg]">
            {/* Cover placeholder until Jana's cover file is supplied */}
            <div className="flex justify-center"><Logo size="lg" /></div>
            <h3 className="font-display text-6xl mt-6 leading-tight">The art<br />of hosting</h3>
            <p className="tracking-[0.25em] text-xs font-semibold mt-6">SIMPLE PLEASURES<br />MADE TO SHARE</p>
            <p className="mt-8 text-sm font-medium">Vol 1 · Coming soon</p>
          </div>
          <div>
            <h2 className="font-display text-5xl text-deep-olive">The art of hosting</h2>
            <p className="mt-4 text-lg">
              Eight tables, each a complete menu with its own mood, season,
              and plan. Here&apos;s a taste of three of them — the rest stay
              under wraps until closer to launch.
            </p>
            <ul className="mt-8 space-y-4">
              {teaserTables.map((t) => (
                <li key={t.name} className="border-b border-deep-olive/10 pb-3">
                  <span className="font-semibold">{t.name}</span>
                  <span className="block text-sm mt-0.5">{t.sell}</span>
                </li>
              ))}
              <li className="text-sm italic pt-1">
                And five more tables inside — plus the foundations: how to
                plan a menu, set a work order, and equip a kitchen that
                works. Join the list and I&apos;ll reveal them one by one.
              </li>
            </ul>
            <Link href="#join-the-table" className="inline-block mt-8 bg-lemon text-deep-olive font-semibold px-7 py-3.5 rounded-full hover:bg-olive hover:text-cream transition-colors">
              Join the list for the reveals
            </Link>
          </div>
        </div>
      </section>

      {/* From the journal */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="stripe-break-gold mb-12 rounded-full" />
        <h2 className="font-display text-5xl text-deep-olive">From the journal</h2>
        <p className="mt-3 text-lg">A new recipe, a hosting ritual, or a seasonal table every week — the companion to the book, not the book itself.</p>
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {posts.map((p) => (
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
      </section>

      {/* Journal categories — reader-facing, not the book's tables */}
      <section id="journal-categories" className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="font-display text-5xl text-deep-olive">Start where you are</h2>
        <p className="mt-3 text-lg">Whether you are looking for new recipe inspiration, trying to spruce up your hosting skills, or just looking for general guidance, you can peruse through the sections below.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-10">
          {categories.map((c) => (
            <Link key={c.slug} href={`/journal#${c.slug}`} className={`${c.colour} ${c.ink} rounded-3xl overflow-hidden min-h-44 flex flex-col hover:-translate-y-1 transition-transform`}>
              {c.slug === "from-my-kitchen" && <StripePanel variant="lemon" className="h-20 w-full object-cover object-center" />}
              {c.slug === "hosting-rituals" && <PatternTile name="blue-stripes" className="h-20 w-full object-cover object-center" />}
              {c.slug === "pantry-staples" && <PatternTile name="lemon-stripes" className="h-20 w-full object-cover object-center" />}
              {c.slug === "seasonal-tables" && <PatternTile name="tomato-gingham" className="h-20 w-full object-cover object-center" />}
              {c.slug === "sweet-things" && <StripePanel variant="tomato" className="h-20 w-full object-cover object-center" />}
              <span className="p-6 flex flex-col justify-end flex-1">
                <span className="font-display text-3xl leading-tight">{c.name}</span>
                <span className="text-sm mt-2 opacity-90">{c.sell}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* The fridge note — pantry staples */}
      <section className="max-w-6xl mx-auto px-6 pb-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-tomato uppercase">Never run out</p>
          <h2 className="font-display text-5xl text-deep-olive mt-3">Fridge and Pantry Staples</h2>
          <p className="mt-5 text-lg leading-relaxed">
            Every kitchen has a note like this — the things that must never
            run out, because with them in the house, dinner is always
            possible. These are mine.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            Tick what you&apos;re missing, copy the list, and your future
            self will thank you at 6pm on a Tuesday.
          </p>
          <Link href="/journal#pantry-staples" className="inline-block mt-6 font-semibold text-olive hover:text-tomato">
            More pantry staples in the journal →
          </Link>
        </div>
        <FridgeNote />
      </section>

      {/* About */}
      <section className="bg-petal/35 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <Image
            src={`${basePath}/images/optimised/imke_portrait.webp`}
            alt="Imke Bekker, founder and head chef of Ooh Butter"
            width={900} height={1100}
            className="rounded-[2rem] object-cover w-full max-h-[560px]"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-tomato uppercase">West Africa · South Africa · Canada</p>
            <h2 className="font-display text-5xl text-deep-olive mt-3">Hello, I&apos;m Imke.</h2>
            <p className="mt-5 text-lg leading-relaxed">
              Nothing beats the quiet ritual of tying on an apron, pulling
              out my favourite knives, and setting the stage for an afternoon
              — or even five stolen minutes — in front of the stove.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              After training at Le Cordon Bleu and cooking across three
              continents, I&apos;ve learned that good food is the fastest way
              to turn an unfamiliar place into home. A simple dash of cinnamon
              still carries me back to rainy Cape Town winters, eating warm
              cinnamon-and-sugar pancakes beside the fireplace — the exact
              kind of comfort and memory-making I hope to bring to your table.
            </p>
            <Link href="/about" className="inline-block mt-6 font-semibold text-olive hover:text-tomato">
              More about me →
            </Link>
          </div>
        </div>
      </section>

      {/* Work with me */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <PatternTile name="tomato-gingham" className="w-24 h-24 object-cover rounded-2xl rotate-2 shadow-sm mx-auto mb-8" />
        <h2 className="font-display text-5xl text-deep-olive">Work with me</h2>
        <p className="mt-5 text-lg leading-relaxed">
          I teach, and occasionally I cook for other people&apos;s tables —
          private dinners, small celebrations, a menu built around your
          people. If that sounds like your kind of gathering, tell me about it.
        </p>
        <Link href="/work-with-me" className="inline-block mt-7 border-2 border-olive text-olive font-semibold px-7 py-3.5 rounded-full hover:bg-olive hover:text-cream transition-colors">
          Enquire
        </Link>
      </section>

      {/* Newsletter */}
      <section id="join-the-table" className="bg-sky text-deep-olive py-20">
        <div className="max-w-3xl mx-auto px-6 text-center flex flex-col items-center">
          <div className="flex items-center gap-6">
            <PatternTile name="lemon-stripes" className="hidden sm:block w-20 h-20 object-cover rounded-2xl -rotate-3 shadow-sm" />
            <ObBadge className="w-16 h-16 text-3xl" />
            <PatternTile name="blue-stripes" className="hidden sm:block w-20 h-20 object-cover rounded-2xl rotate-3 shadow-sm" />
          </div>
          <h2 className="font-display text-6xl text-deep-olive mt-6">Join the table</h2>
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
