"use client";

import { iconSlugs } from "@/lib/data";

type Props = {
  items: string[];
  reverse?: boolean;
  className?: string;
};

export default function Marquee({ items, reverse = false, className = "" }: Props) {
  const doubled = [...items, ...items];

  return (
    <div className={`relative overflow-hidden border-y border-line py-3 sm:py-4 ${className}`}>
      <div className={`marquee-track ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {doubled.map((item, i) => {
          const slug = iconSlugs[item];
          return (
            <span
              key={`${item}-${i}`}
              data-cursor="hover"
              className="group inline-flex shrink-0 items-center gap-3 font-display text-xl font-bold uppercase tracking-tightest sm:gap-4 sm:text-2xl md:text-3xl lg:text-[2rem]"
            >
              {slug ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={`https://cdn.simpleicons.org/${slug}/eee5d6`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-5 w-5 shrink-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100 sm:h-6 sm:w-6 md:h-7 md:w-7"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              ) : null}
              <span className="transition-colors duration-300 group-hover:text-accent">
                {item}
              </span>
              <span
                className="ml-1 inline-block h-1 w-1 rounded-full bg-accent/40 sm:h-1.5 sm:w-1.5"
                aria-hidden="true"
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}
