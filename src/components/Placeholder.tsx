/** Clearly-marked stand-in for content that hasn't been written yet (see data.ts). */
export default function Placeholder({ children, field }: { children: React.ReactNode; field?: string }) {
  return (
    <div className="rounded-[16px] border-2 border-dashed border-brand/30 bg-brand-soft p-5 text-[15px] leading-relaxed text-brand">
      <span className="mb-1.5 inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide">
        Placeholder
      </span>
      <p>{children}</p>
      {field ? (
        <p className="mt-1 text-[13px] text-brand/80">
          Add it in <code className="rounded bg-white px-1 py-0.5 text-[12px]">data.ts → {field}</code>
        </p>
      ) : null}
    </div>
  );
}
