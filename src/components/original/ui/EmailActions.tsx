"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export default function EmailActions({ children }: { children?: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setManualCopy(false);
    } catch {
      setCopied(false);
      setManualCopy(true);
    }
  }
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="action-button action-primary"
        >
          <Mail size={16} aria-hidden="true" /> Email Me
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="action-button action-secondary"
        >
          {copied ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}
          {copied ? "Copied" : "Copy email"}
        </button>
        {children}
      </div>
      <p className="mt-4 break-all text-sm text-slate-400">
        <a href={`mailto:${profile.email}`} className="hover:text-cyan-300">
          {profile.email}
        </a>
      </p>
      <p
        role="status"
        className="mt-2 text-sm leading-6 text-cyan-300 empty:hidden"
      >
        {copied
          ? "Email address copied."
          : manualCopy
            ? "Select and copy the address below."
            : ""}
      </p>
      {manualCopy && (
        <input
          type="text"
          aria-label="Email address to copy manually"
          readOnly
          value={profile.email}
          onFocus={(event) => event.currentTarget.select()}
          className="mt-3 w-full max-w-sm rounded-xl border border-white/20 bg-[#0b1c2b] p-3 text-base text-white"
        />
      )}
    </div>
  );
}
