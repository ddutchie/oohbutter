import Image from "next/image";
import Link from "next/link";
import basePath from "@/lib/basePath";
import { StripePanel } from "@/components/Illustration";

export const metadata = { title: "About Imke — Ooh Butter!" };

export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-14 items-start">
      <div>
      <Image
        src={`${basePath}/images/optimised/imke_portrait.webp`}
        alt="Imke Bekker, founder and head chef of Ooh Butter"
        width={900} height={1100}
        className="rounded-[2rem] object-cover w-full max-h-[640px]"
        priority
      />
      <StripePanel variant="tomato" className="w-40 rounded-2xl rotate-2 shadow-sm mt-8 ml-auto" />
      </div>
      <div>
        <p className="text-xs font-semibold tracking-[0.25em] text-tomato uppercase">West Africa · South Africa · Canada</p>
        <h1 className="font-display text-6xl text-deep-olive mt-3">Hello, I&apos;m Imke.</h1>
        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          <p>
            I love to eat, but even more than that, I love putting on an
            apron, pulling out my favourite knives, and setting the stage for
            a day — or five stolen minutes — in front of the stove.
          </p>
          <p>
            I trained at Le Cordon Bleu, cooked in kitchens all over the
            world, and learned how to turn unfamiliar places into home: West
            Africa, South Africa, and now Toronto. The surest way I&apos;ve
            found is bringing people around a table. A dash of cinnamon still
            carries me back to rainy Cape Town winters, eating warm
            cinnamon-and-sugar pancakes beside the fireplace.
          </p>
          <p>
            Ooh Butter is where that all lands — complete menus, calm plans,
            and food that remembers where it came from. My cookbook,{" "}
            <em>The art of hosting</em>, is on its way; the journal is where
            the tables are set in the meantime.
          </p>
          <p className="font-display text-4xl text-tomato">
            &ldquo;Butter adds richness, warmth, and joy.&rdquo;
          </p>
        </div>
        <Link href="/journal" className="inline-block mt-8 bg-lemon text-deep-olive font-semibold px-7 py-3.5 rounded-full hover:bg-olive hover:text-cream transition-colors">
          Read the journal
        </Link>
      </div>
    </section>
  );
}
