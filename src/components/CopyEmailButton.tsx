"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/Icons";

export default function CopyEmailButton({
  email,
  className = "btn btn-secondary",
}: {
  email: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? "Copied!" : "Copy my email"}
      <span className="sr-only" aria-live="polite">
        {copied ? `${email} copied to clipboard` : ""}
      </span>
    </button>
  );
}
