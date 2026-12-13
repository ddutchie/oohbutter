"use client";

import { useState } from "react";

/**
 * Newsletter signup — PLACEHOLDER. No backend yet: on submit it shows a
 * friendly note. Wire to the chosen platform (Substack/Mailchimp/ConvertKit)
 * once Imke decides; see platform plan open questions.
 */
export default function NewsletterForm({ dark = true }: { dark?: boolean }) {
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <p className={`font-display text-3xl ${dark ? "text-butter-gold" : "text-butter-blue"}`}>
        Your seat is saved — see you at the table.
      </p>
    );
  }
  return (
    <form
      className="flex flex-col sm:flex-row gap-3 max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <input
        type="email"
        required
        placeholder="Your email address"
        aria-label="Email address"
        className="flex-1 rounded-full px-5 py-3 text-charcoal bg-white/95 outline-none focus:ring-2 focus:ring-butter-gold"
      />
      <button
        type="submit"
        className="rounded-full px-6 py-3 font-semibold whitespace-nowrap bg-butter-gold text-charcoal hover:bg-cream transition-colors"
      >
        Save me a seat
      </button>
    </form>
  );
}
