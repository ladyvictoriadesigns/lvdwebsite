"use client";

import { useState } from "react";
import { isValidEmailFormat, suggestEmailCorrection } from "@/lib/email-validation";

/**
 * The inquiry forms' email input, with two safeguards:
 * a "Did you mean …?" prompt when the domain is a known misspelling
 * (gamil.com and friends), and a plain format note once the field is left
 * with something that is not shaped like an email. The visitor always
 * chooses; their typing is never rewritten silently.
 */
export default function EmailField({
  label,
  value,
  onChange,
  required = false,
  hint,
}: {
  label: string;
  value: string;
  onChange: (email: string) => void;
  required?: boolean;
  /** Small line under the label, e.g. why we ask early in the form. */
  hint?: string;
}) {
  const [touched, setTouched] = useState(false);
  const [dismissed, setDismissed] = useState<string | null>(null);

  const suggestion = value.trim() ? suggestEmailCorrection(value) : null;
  const showSuggestion = Boolean(suggestion) && dismissed !== suggestion;
  const showFormatNote = touched && value.trim().length > 0 && !isValidEmailFormat(value) && !showSuggestion;

  return (
    <div className="flex flex-col gap-2 relative group">
      <label className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 group-focus-within:text-gold transition-colors font-semibold">
        {label}{required ? " *" : ""}
      </label>
      {hint && <p className="font-body text-xs text-ink/55 -mt-1">{hint}</p>}
      <input
        type="email"
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => setTouched(true)}
        className="w-full bg-transparent border-b border-ink/20 pb-3 font-body text-lg text-ink outline-none focus:border-gold transition-colors placeholder:text-ink/20"
        placeholder="you@example.com"
        autoComplete="email"
      />
      {showSuggestion && suggestion && (
        <p className="font-body text-xs text-ink/70 flex flex-wrap items-center gap-x-2 gap-y-1">
          Did you mean <span className="font-semibold text-ink">{suggestion}</span>?
          <button
            type="button"
            onClick={() => { onChange(suggestion); setDismissed(suggestion); }}
            className="font-semibold uppercase tracking-widest text-[10px] text-gold underline underline-offset-2 hover:text-ink transition-colors cursor-pointer"
          >
            Use this address
          </button>
          <button
            type="button"
            onClick={() => setDismissed(suggestion)}
            className="uppercase tracking-widest text-[10px] text-ink/45 hover:text-ink transition-colors cursor-pointer"
          >
            No, mine is right
          </button>
        </p>
      )}
      {showFormatNote && (
        <p className="font-body text-xs text-red-700" role="alert">
          That email doesn&rsquo;t look complete yet. Please check it so we can reach you.
        </p>
      )}
    </div>
  );
}
