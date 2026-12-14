import Image from "next/image";
import Link from "next/link";
import basePath from "@/lib/basePath";
import Logo, { ObBadge } from "./Logo";
import { IllustrationStrip } from "./Illustration";

export default function Footer() {
  return (
    <footer className="bg-cream">
      <IllustrationStrip />
      <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row gap-10 md:items-start md:justify-between">
        <div>
          <Logo />
          <p className="font-display text-2xl text-tomato mt-4">Good food. Warm hearts. Happy tables.</p>
          <p className="text-sm mt-3 max-w-xs">
            Complete tables, calm plans, and food that remembers where it came from. By Imke Bekker, Toronto.
          </p>
        </div>
        <nav className="flex flex-col gap-2 text-sm font-medium">
          <Link href="/#the-book" className="hover:text-olive">The Book</Link>
          <Link href="/journal" className="hover:text-olive">Journal</Link>
          <Link href="/about" className="hover:text-olive">About Imke</Link>
          <Link href="/work-with-me" className="hover:text-olive">Work With Me</Link>
        </nav>
        <div className="flex flex-col gap-2 text-sm">
          <a href="https://www.instagram.com/ooh.butter" target="_blank" rel="noreferrer" className="font-medium hover:text-olive">
            Instagram · @ooh.butter
          </a>
          <span>West Africa · South Africa · Canada</span>
          <ObBadge className="w-14 h-14 text-2xl mt-2" />
        </div>
      </div>
      <div className="border-t border-deep-olive/15 py-5 text-center text-xs flex items-center justify-center gap-1.5">
        <span>© {new Date().getFullYear()} Ooh Butter!</span>
        <Image
          src={`${basePath}/images/brand/butter-icon.png`}
          alt=""
          width={20}
          height={20}
          className="h-4 w-4"
          aria-hidden="true"
        />
        <span>Imke Bekker</span>
      </div>
    </footer>
  );
}
