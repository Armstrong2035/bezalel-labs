import Link from "next/link";
import { site } from "@/content/site";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Approach", href: "/#approach" },
  { label: "Studio", href: "/#studio" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="z-30 border-b-2 border-ink bg-paper md:sticky md:top-0">
      {/* On narrow screens the navigation goes onto a second line. */}
      <div className="wrap flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 py-4">
        <Link
          href="/"
          translate="no"
          className="face-condensed text-[1.75rem] leading-none transition-colors hover:text-mark"
        >
          {site.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex gap-x-6 text-small font-medium sm:gap-x-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-mark">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
