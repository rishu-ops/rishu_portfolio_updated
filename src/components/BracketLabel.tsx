type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function BracketLabel({ children, className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-cream/15 bg-ink/40 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-cream/85 backdrop-blur-sm sm:gap-3 sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[0.24em] ${className}`}
    >
      <span className="font-display text-sm leading-none text-accent sm:text-base">{"{"}</span>
      <span>{children}</span>
      <span className="font-display text-sm leading-none text-accent sm:text-base">{"}"}</span>
    </span>
  );
}
