import Link from "next/link";

export const metadata = { title: "Work With Me — Ooh Butter!" };

export default function WorkWithMe() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-20 text-center">
      <h1 className="font-display text-6xl text-butter-blue">Work with me</h1>
      <p className="mt-6 text-lg leading-relaxed">
        I teach, and occasionally I cook for other people&apos;s tables —
        private dinners, small celebrations, a menu built around your people.
        If that sounds like your kind of gathering, tell me about it.
      </p>
      <p className="mt-4 text-lg leading-relaxed">
        No packages, no set menus — just a conversation about your table.
      </p>
      {/* Enquiry route placeholder: point at Imke's preferred email/form */}
      <Link href="/#join-the-table" className="inline-block mt-9 bg-butter-gold text-charcoal font-semibold px-8 py-4 rounded-full hover:bg-butter-blue hover:text-cream transition-colors">
        Enquire
      </Link>
    </section>
  );
}
