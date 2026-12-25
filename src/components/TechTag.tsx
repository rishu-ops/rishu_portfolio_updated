import { TECH_LOGOS } from "@/components/techLogos";

/** White pill with the tool's official logo (falls back to a small dot). */
export default function TechTag({
  name,
  size = "md",
  as: Tag = "span",
}: {
  name: string;
  size?: "md" | "lg";
  as?: "span" | "li";
}) {
  const logo = TECH_LOGOS[name];
  const lg = size === "lg";
  return (
    <Tag
      className={`inline-flex items-center whitespace-nowrap rounded-full border border-[rgba(30,41,59,0.1)] bg-white font-semibold text-ink shadow-[0_1px_2px_rgba(30,41,59,0.06)] transition-[transform,box-shadow,border-color] duration-200 ease-soft hover:-translate-y-0.5 hover:border-[rgba(2,89,78,0.3)] hover:shadow-soft ${
        lg ? "h-10 gap-2.5 pl-2 pr-4 text-[15px]" : "h-9 gap-2 pl-1.5 pr-3.5 text-[14px]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-full bg-[#f6f3ee] ${lg ? "h-7 w-7" : "h-6 w-6"}`}
      >
        {logo ? (
          <svg viewBox="0 0 24 24" className={lg ? "h-[18px] w-[18px]" : "h-4 w-4"} fill={logo.hex}>
            <path d={logo.d} />
          </svg>
        ) : (
          <span className="h-2 w-2 rounded-full bg-brand" />
        )}
      </span>
      {name}
    </Tag>
  );
}
