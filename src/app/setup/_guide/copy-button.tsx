"use client";

import { useState } from "react";

export function CopyButton({ text, label = "Copy instruction" }: { text: string; label?: string }) {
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
      className="btn sm"
    >
      {copied ? "Copied" : label}
    </button>
  );
}
