"use client";

import { useActionState, useRef } from "react";
import { uploadTranscript } from "./actions";
import { OutputView } from "./output";

const idle = { status: "idle" } as const;

export default function UploadPage() {
  const [state, action, pending] = useActionState(uploadTranscript, idle);
  const nameRef = useRef<HTMLInputElement>(null);
  const transcriptRef = useRef<HTMLTextAreaElement>(null);

  if (state.status === "success") {
    return <OutputView filename={state.filename} content={state.content} />;
  }

  return (
    <div className="py-16 bg-white flex items-center justify-center px-6">
      <div className="w-full max-w-2xl">
        <h1 className="text-6xl font-bold text-[#15101c] mb-2 tracking-[-0.05em]">
          Upload transcript
        </h1>
        <p className="text-base text-[#15101c] mb-8">
          Enter the guest name, paste the transcript, and submit. Content package generates instantly.
        </p>

        <form action={action} className="space-y-5">
          <div>
            <label className="block text-base text-[#15101c] font-semibold mb-2">
              Guest name
            </label>
            <input
              ref={nameRef}
              type="text"
              name="guestName"
              placeholder="e.g. Sharath Kuruganty"
              className="w-full border-[3px] border-[#15101c] bg-white px-4 py-3 text-base text-[#15101c] placeholder:text-[#5d5866] focus:outline-none focus:border-[#15101c]"
              required
            />
          </div>

          <div>
            <label className="block text-base text-[#15101c] font-semibold mb-2">
              Transcript
            </label>
            <textarea
              ref={transcriptRef}
              name="transcript"
              placeholder="Paste transcript here..."
              rows={12}
              className="w-full border-[3px] border-[#15101c] bg-white px-4 py-3 text-base text-[#15101c] placeholder:text-[#5d5866] focus:outline-none focus:border-[#15101c] resize-y font-mono"
              required
            />
          </div>

          {state.status === "error" && (
            <p className="text-base font-bold text-[#b3003c]">{state.message}</p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full bg-[#15101c] text-white py-3 text-base font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {pending ? "Generating… this takes 30-60 seconds" : "Generate content package"}
          </button>
        </form>
      </div>
    </div>
  );
}
