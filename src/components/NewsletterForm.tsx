"use client";

import { useId } from "react";

/**
 * Newsletter signup via Substack's public embed endpoint.
 * The confirmation opens in a popup window, leaving the journal page in place.
 */
export default function NewsletterForm() {
  const emailId = `substack-email-${useId().replace(/:/g, "")}`;

  return (
    <form
      action="https://oohbutter.substack.com/api/v1/free?nojs=true"
      method="post"
      target="popupwindow"
      onSubmit={() => {
        window.open("https://oohbutter.substack.com/subscribe", "popupwindow");
      }}
      className="flex flex-col sm:flex-row gap-3 max-w-md w-full"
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
      <button
        type="submit"
        className="rounded-full px-6 py-3 font-semibold whitespace-nowrap bg-lemon text-deep-olive hover:bg-cream transition-colors"
      >
        Save me a seat
      </button>
    </form>
  );
}
