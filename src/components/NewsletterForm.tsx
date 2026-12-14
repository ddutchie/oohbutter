"use client";

import { useId } from "react";

/**
 * Newsletter signup via Buttondown's public embed endpoint.
 * The confirmation opens in a popup window, leaving the journal page in place.
 */
export default function NewsletterForm() {
  const emailId = `buttondown-email-${useId().replace(/:/g, "")}`;

  return (
    <form
      action="https://buttondown.com/api/emails/embed-subscribe/oohbutter"
      method="post"
      target="popupwindow"
      onSubmit={() => {
        window.open("https://buttondown.com/oohbutter", "popupwindow");
      }}
      className="embeddable-buttondown-form flex flex-col sm:flex-row gap-3 max-w-md w-full"
    >
      <label htmlFor={emailId} className="sr-only">
        Email address
      </label>
      <input
        id={emailId}
        type="email"
        name="email"
        autoComplete="email"
        inputMode="email"
        required
        placeholder="Your email address"
        className="flex-1 min-w-0 rounded-full px-5 py-3 text-deep-olive bg-white/95 outline-none focus:ring-2 focus:ring-olive"
      />
      <input type="hidden" name="embed" value="1" />
      <button
        type="submit"
        className="rounded-full px-6 py-3 font-semibold whitespace-nowrap bg-lemon text-deep-olive hover:bg-cream transition-colors"
      >
        Save me a seat
      </button>
    </form>
  );
}
