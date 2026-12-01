"use client";

import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
      }}
      className="text-xs font-bold border border-[#994200] text-[#994200] px-3 py-1.5 hover:bg-[#994200] hover:text-white transition-colors"
    >
      {copied ? "Copied" : "Copy instruction"}
    </button>
  );
}
