"use client";

import { useState } from "react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="shrink-0 text-base px-3 py-1 border-[3px] border-[#15101c] text-[#15101c] hover:bg-[#15101c] hover:text-white hover:border-[#15101c] transition-colors"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function Block({ label, content }: { label?: string; content: string }) {
  return (
    <div className="mb-4">
      {label && (
        <p className="text-base text-[#15101c] font-semibold mb-2">{label}</p>
      )}
      <div className="flex gap-2 items-start">
        <pre className="flex-1 text-base text-[#15101c] leading-relaxed whitespace-pre-wrap bg-white border-[3px] border-[#15101c] p-4 font-mono">
          {content.trim()}
        </pre>
        <CopyButton text={content.trim()} />
      </div>
    </div>
  );
}

function parseSubSections(content: string): { label: string; content: string }[] {
  const parts = content.split(/\n###+ /);
  if (parts.length <= 1) return [{ label: "", content: content.trim() }];
  const result: { label: string; content: string }[] = [];
  if (parts[0].trim()) result.push({ label: "", content: parts[0].trim() });
  for (let i = 1; i < parts.length; i++) {
    const newline = parts[i].indexOf("\n");
    const label = newline > -1 ? parts[i].slice(0, newline).trim() : parts[i].trim();
    const body = newline > -1 ? parts[i].slice(newline + 1).trim() : "";
    if (body) result.push({ label, content: body });
  }
  return result;
}

function parseSections(raw: string): { title: string; short: string; content: string }[] {
  const parts = raw.split(/\n?## SECTION \d+: /);
  const sections: { title: string; short: string; content: string }[] = [];
  const shorts = ["Edit 1", "Edit 2", "Intro", "YouTube", "Substack", "Show X", "Gautham X", "Rahul X", "LinkedIn", "Clips"];
  const start = parts[0].trim() ? 0 : 1;
  for (let i = start; i < parts.length; i++) {
    const part = parts[i];
    const newline = part.indexOf("\n");
    const title = newline > -1 ? part.slice(0, newline).trim() : part.trim();
    const content = newline > -1 ? part.slice(newline + 1).trim() : "";
    if (title) sections.push({ title, short: shorts[sections.length] ?? title, content });
  }
  return sections;
}

export function OutputView({ filename, content }: { filename: string; content: string }) {
  const sections = parseSections(content);
  const [active, setActive] = useState(0);

  const current = sections[active];
  const subSections = current ? parseSubSections(current.content) : [];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-[#15101c] bg-white px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-base text-[#15101c] font-semibold">Content package ready</p>
          <p className="text-base font-mono text-[#5d5866] mt-0.5">{filename}</p>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="text-base text-[#15101c] border-[3px] border-[#15101c] px-4 py-2 hover:bg-[#15101c]/5 transition-colors"
        >
          New episode
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#15101c] bg-white px-6 overflow-x-auto">
        <div className="flex gap-0 min-w-max">
          {sections.map((s, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-4 py-3 text-base font-semibold border-b-2 transition-colors whitespace-nowrap ${
                active === i
                  ? "border-[#15101c] text-[#15101c]"
                  : "border-transparent text-[#5d5866] hover:text-[#15101c]"
              }`}
            >
              {s.short}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-8">
        {sections.length === 0 ? (
          <Block content={content} />
        ) : current && (
          <>
            <h2 className="text-lg font-bold text-[#15101c] mb-6 tracking-[-0.05em]">
              {current.title}
            </h2>
            {subSections.map((sub, i) => (
              <Block key={i} label={sub.label || undefined} content={sub.content} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
