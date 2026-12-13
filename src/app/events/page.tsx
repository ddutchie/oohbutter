import Link from "next/link";

/** Retired page: static-export friendly redirect (meta refresh + link). */
export default function RedirectPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/work-with-me" />
      <section className="max-w-2xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-5xl text-butter-blue">This table has moved.</h1>
        <p className="mt-4 text-lg">Ooh Butter is now a journal of complete tables and calm hosting.</p>
        <Link href="/work-with-me" className="inline-block mt-7 bg-butter-blue text-cream font-semibold px-7 py-3.5 rounded-full">
          Continue →
        </Link>
      </section>
    </>
  );
}
