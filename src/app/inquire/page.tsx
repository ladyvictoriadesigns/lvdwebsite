"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import Magnetic from "@/components/Magnetic";
import Image from "next/image";
import { media } from "@/lib/media-slots";
import { INQUIRY_INVESTMENTS } from "@/data/inquiry-investments";
import { submitLead } from "@/lib/lead-submit";
import { useLeadDraft } from "@/lib/use-lead-draft";
import { looksLikeEmail, suggestEmail } from "@/lib/email-typo";
import { useRouter } from "next/navigation";

type FormData = {
  celebrationType: string;
  date: string;
  dateUndecided: boolean;
  venue: string;
  venueUndecided: boolean;
  guestCount: string;
  services: string[];
  vision: string;
  investment: string;
  name: string;
  email: string;
  phone: string;
  source: string;
};

// Shows "Did you mean name@gmail.com?" under an email field when the domain looks mistyped.
// Continue waits until they pick one of the two buttons (Irene, Dec 4 2026). Never changes the email on its own.
function EmailSuggestion({ email, show, onAccept, onKeep }: { email: string; show: boolean; onAccept: (fixed: string) => void; onKeep: () => void }) {
  const suggestion = suggestEmail(email);
  if (!suggestion || !show) return null;
  const chip = "rounded-full border px-4 py-2 font-body text-xs transition-colors text-left [overflow-wrap:anywhere]";
  return (
    <div className="mt-2 rounded-sm border border-gold/40 bg-gold/5 p-3" role="status">
      <p className="font-body text-xs text-ink/80 mb-2">Did you mean <b className="text-ink">{suggestion}</b>?</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => onAccept(suggestion)} className={`${chip} border-ink bg-ink text-ivory hover:bg-gold hover:text-ink hover:border-gold`}>
          Yes, use {suggestion}
        </button>
        <button type="button" onClick={onKeep} className={`${chip} border-ink/25 text-ink/70 hover:border-ink hover:text-ink`}>
          No, keep {email.trim()}
        </button>
      </div>
    </div>
  );
}

/** "2027-07-06" -> "July 6, 2027" for the review screen. */
function readableDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value;
  const [, year, month, day] = match.map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default function InquirePage() {
  const [step, setStep] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  
  const [formData, setFormData] = useState<FormData>({
    celebrationType: "",
    date: "",
    dateUndecided: false,
    venue: "",
    venueUndecided: false,
    guestCount: "",
    services: [],
    vision: "",
    investment: "",
    name: "",
    email: "",
    phone: "",
    source: ""
  });
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Partial inquiry autosave (see src/lib/use-lead-draft.ts).
  // "contact_first" tells the portal which step names to show for this draft (the order
  // changed Dec 2026). Only sent once they have typed something, so empty visits save nothing.
  // Name, email and phone are all required (Irene, Dec 4 2026), so every lead is callable.
  const contactReady = Boolean(formData.name.trim()) && looksLikeEmail(formData.email) && formData.phone.replace(/\D/g, "").length >= 10;
  // The typo prompt holds Continue until they confirm or correct the email.
  const [keptEmail, setKeptEmail] = useState("");
  const emailKept = keptEmail !== "" && keptEmail === formData.email.trim().toLowerCase();
  const emailNeedsAnswer = Boolean(suggestEmail(formData.email)) && !emailKept;
  // Quiet while they type ("gmail.c" is just unfinished). Checked when they leave the
  // email box or press Continue; then the prompt shows and Continue waits for an answer.
  const [emailChecked, setEmailChecked] = useState(false);
  const showEmailPrompt = emailChecked && emailNeedsAnswer;
  // Last step opens a review screen first; nothing sends until "Send Inquiry".
  const [reviewing, setReviewing] = useState(false);
  const startedContact = Boolean(formData.name.trim() || formData.email.trim() || formData.phone.trim());
  const leadDraft = useLeadDraft({
    form: "inquire",
    step: Math.min(step, 5),
    fields: formData,
    extra: startedContact ? { stepOrder: "contact_first", venueUndecided: formData.venueUndecided || undefined } : {},
  });

  const isInitialMount = useRef(true);

  // Handle GSAP animation between steps
  useEffect(() => {
    if (!containerRef.current) return;

    // Scroll to top of form on step change so mobile users see the question
    if (isInitialMount.current) {
      isInitialMount.current = false;
    } else if (step < 6) {
      if (window.innerWidth < 1024) {
        // Offset by a small amount so the step number is clearly visible
        const y = containerRef.current.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".step-content",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [step, reviewing]);

  const nextStep = () => {
    if (step < 5) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);
    leadDraft.pause();

    try {
      const uploadedUrls: string[] = [];
      
      // Upload images in parallel
      if (attachments.length > 0) {
        const uploadPromises = attachments.map(async (file) => {
          const form = new FormData();
          form.append("file", file);
          const uploadRes = await fetch("/api/leads/upload", {
            method: "POST",
            body: form,
          });
          const uploadData = await uploadRes.json();
          if (!uploadRes.ok) throw new Error(uploadData.error || "Failed to upload image.");
          return uploadData.url;
        });

        const urls = await Promise.all(uploadPromises);
        urls.forEach(url => {
          if (url) uploadedUrls.push(url);
        });
      }

      await submitLead({
        source: "inquire",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        celebrationType: formData.celebrationType,
        date: formData.dateUndecided ? "" : formData.date,
        dateUndecided: formData.dateUndecided,
        venue: formData.venueUndecided ? "Still looking for a venue" : formData.venue,
        guestCount: formData.guestCount,
        services: formData.services,
        vision: formData.vision,
        investment: formData.investment,
        referralSource: formData.source,
        attachments: uploadedUrls,
        payload: formData,
        ...leadDraft.submitFields(),
      });
      leadDraft.finish();
      router.push("/thank-you");
    } catch (error) {
      leadDraft.resume();
      setSubmitError(error instanceof Error ? error.message : "Could not submit your inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isIntimateGuestCount = formData.guestCount === "Under 50 Guests";

  return (
    <main className="w-full min-h-screen bg-ivory text-ink flex flex-col lg:flex-row relative overflow-x-clip">
      
      {/* LEFT SIDE: Sticky Editorial Image (Hidden on Step 6 confirmation so it expands full screen) */}
      {step !== 6 && (
        <div className="w-full lg:w-1/2 h-[40vh] lg:h-screen lg:sticky lg:top-0 relative overflow-hidden z-10">
          <Image
            src={media["inquire.hero"]}
            alt="Lady Victoria Designs Event Planning"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            fetchPriority="high"
            className="w-full h-full object-cover scale-[1.05]"
          />
          <div className="absolute inset-0 bg-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          
          <div className="absolute bottom-8 left-6 right-6 sm:left-8 sm:right-8 lg:bottom-16 lg:left-12 lg:right-12 text-ivory min-w-0">
            <h2 className="font-display text-[clamp(1.9rem,8vw,3rem)] lg:text-6xl leading-[1.08] mb-2 max-w-[12ch] lg:max-w-[14ch]">
              &ldquo;Every detail from the flowers<span className="hidden lg:inline"><br /></span>{" "}to the lighting was perfect.&rdquo;
            </h2>
            <p className="font-body text-xs uppercase tracking-widest text-ivory/70 mt-4">NICOLE • ★★★★★ GOOGLE REVIEW</p>
          </div>
        </div>
      )}

      {/* RIGHT SIDE (OR FULL SCREEN ON CONFIRMATION): The Form */}
      <div className={`w-full ${step === 6 ? 'lg:w-full max-w-[1200px] mx-auto pt-32' : 'lg:w-1/2 pt-12'} flex justify-center lg:items-center lg:pt-32 pb-16 px-6 lg:px-20 z-20 min-h-[60vh]`}>
        <div ref={containerRef} className={`w-full ${step === 6 ? 'max-w-[1000px]' : 'max-w-[600px]'} relative`}>

          {/* Progress bar: thin gold line that fills as they move through the five steps. */}
          {step <= 5 && (
            <div className="mb-10">
              <p className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 font-semibold mb-2" aria-live="polite">
                {step === 5 && reviewing ? "Review and send" : `Step ${step} of 5`}
              </p>
              <div
                className="h-[3px] w-full bg-ink/10 rounded-full overflow-hidden"
                role="progressbar"
                aria-label="Inquiry progress"
                aria-valuemin={1}
                aria-valuemax={5}
                aria-valuenow={step}
              >
                <div className="h-full bg-gold rounded-full transition-[width] duration-500 ease-out" style={{ width: `${(step / 5) * 100}%` }} />
              </div>
            </div>
          )}
          
          {/* STEP 1: Contact details first (Irene, Dec 4 2026). Name, email and phone all required. */}
          {step === 1 && (
            <form className="step-content" onSubmit={(e) => {
              e.preventDefault();
              if (!contactReady) return;
              if (emailNeedsAnswer) { setEmailChecked(true); return; }
              nextStep();
            }}>
              <div className="mb-10">
                <span className="text-gold font-display text-lg mb-3 block">01</span>
                <h1 className="font-display text-4xl sm:text-5xl text-ink mb-4 leading-tight">Let&rsquo;s start with you.</h1>
                <p className="font-body text-sm text-ink/70">Irene will review your vision and follow up directly.</p>
              </div>

              <div className="flex flex-col gap-8 mb-12">
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col gap-2 relative group">
                    <label className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 group-focus-within:text-gold transition-colors font-semibold">
                      Your Name(s) *
                    </label>
                    <input 
                      type="text" 
                      autoComplete="name"
                      required
                      placeholder="e.g. Nicole & Alexander"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-transparent border-b border-ink/20 pb-3 font-display text-xl text-ink outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2 relative group">
                    <label className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 group-focus-within:text-gold transition-colors font-semibold">
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      autoComplete="email"
                      inputMode="email"
                      required
                      value={formData.email}
                      onChange={(e) => { setEmailChecked(false); setFormData((prev) => ({ ...prev, email: e.target.value })); }}
                      onBlur={() => setEmailChecked(true)}
                      className="w-full bg-transparent border-b border-ink/20 pb-3 font-body text-lg text-ink outline-none focus:border-gold transition-colors placeholder:text-ink/20"
                      placeholder="you@example.com"
                    />
                    <EmailSuggestion
                      email={formData.email}
                      show={showEmailPrompt}
                      onAccept={(fixed) => setFormData((prev) => ({ ...prev, email: fixed }))}
                      onKeep={() => setKeptEmail(formData.email.trim().toLowerCase())}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col gap-2 relative group">
                    <label className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 group-focus-within:text-gold transition-colors font-semibold">
                      Phone Number *
                    </label>
                    <input 
                      type="tel" 
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-transparent border-b border-ink/20 pb-3 font-body text-lg text-ink outline-none focus:border-gold transition-colors placeholder:text-ink/20"
                      placeholder="(202) 555-0123"
                    />
                  </div>

                </div>
              </div>

              <div className="flex justify-end">
                <Magnetic>
                  <button 
                    type="submit"
                    disabled={!contactReady || showEmailPrompt}
                    className="bg-ink text-ivory font-body text-[10px] uppercase tracking-[0.2em] px-6 py-3 sm:px-10 sm:py-4 hover:bg-gold hover:text-ink transition-colors disabled:opacity-50 disabled:hover:bg-ink disabled:hover:text-ivory flex items-center gap-3 rounded-full"
                  >
                    Continue <span className="text-sm">→</span>
                  </button>
                </Magnetic>
              </div>
            </form>
          )}

          {/* STEP 2: Celebration Type */}
          {step === 2 && (
            <div className="step-content">
              <div className="mb-10">
                <span className="text-gold font-display text-lg mb-3 block">02</span>
                <h1 className="font-display text-4xl sm:text-5xl text-ink mb-4 leading-tight">What are we celebrating?</h1>
                <p className="font-body text-sm text-ink/70">Choose the closest fit for your event.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {[
                  { id: "wedding", title: "Wedding", desc: "Ceremony and reception" },
                  { id: "private", title: "Private celebration", desc: "Milestone or social event" },
                  { id: "corporate", title: "Corporate or nonprofit", desc: "Gala, dinner, or brand event" },
                  { id: "other", title: "Something else", desc: "Tell us what you have in mind" }
                ].map(type => (
                  <button
                    type="button"
                    key={type.id}
                    onClick={() => setFormData((prev) => ({ ...prev, celebrationType: type.title }))}
                    aria-pressed={formData.celebrationType === type.title}
                    className={`relative border p-6 text-left cursor-pointer transition-all duration-300 rounded-sm flex flex-col justify-between ${
                      formData.celebrationType === type.title 
                        ? 'border-ink bg-ink/5 shadow-sm' 
                        : 'border-ink/20 hover:border-ink/50'
                    }`}
                  >
                    <div className="pr-8 mb-2">
                      <h3 className="font-display text-xl text-ink mb-1">{type.title}</h3>
                      <p className="font-body text-xs text-ink/60 leading-relaxed">{type.desc}</p>
                    </div>
                    {/* Positioned cleanly in top-right corner */}
                    <div className={`absolute top-5 right-5 w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                      formData.celebrationType === type.title ? 'border-gold bg-gold/10' : 'border-ink/25'
                    }`}>
                      {formData.celebrationType === type.title && <div className="w-2.5 h-2.5 bg-gold rounded-full" />}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <button type="button" onClick={prevStep} className="font-body text-xs uppercase tracking-widest text-ink/50 hover:text-ink transition-colors flex items-center gap-2">
                  <span>←</span> Back
                </button>
                <Magnetic>
                  <button 
                    onClick={nextStep}
                    disabled={!formData.celebrationType}
                    className="bg-ink text-ivory font-body text-[10px] uppercase tracking-[0.2em] px-6 py-3 sm:px-10 sm:py-4 hover:bg-gold hover:text-ink transition-colors disabled:opacity-50 disabled:hover:bg-ink disabled:hover:text-ivory flex items-center gap-3 rounded-full"
                  >
                    Continue <span className="text-sm">→</span>
                  </button>
                </Magnetic>
              </div>
            </div>
          )}

          {/* STEP 3: Date, Venue & Guest Count */}
          {step === 3 && (
            <div className="step-content">
              <div className="mb-10">
                <span className="text-gold font-display text-lg mb-3 block">03</span>
                <h1 className="font-display text-4xl sm:text-5xl text-ink mb-4 leading-tight">Where, when, &amp; how many?</h1>
                <p className="font-body text-sm text-ink/70">Estimates are fine if details are still coming together.</p>
              </div>

              <div className="flex flex-col gap-8 mb-12">
                
                {/* Event Date */}
                <div className="flex flex-col gap-2 relative group">
                  <label className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 group-focus-within:text-gold transition-colors font-semibold">
                    Event Date *
                  </label>
                  <input 
                    type="date" 
                    required={!formData.dateUndecided}
                    disabled={formData.dateUndecided}
                    min={new Date().toISOString().split("T")[0]}
                    value={formData.date}
                    onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                    className="w-full bg-transparent border-b border-ink/20 pb-3 font-body text-lg text-ink outline-none focus:border-gold transition-colors text-ink/80 focus:text-ink disabled:opacity-40 disabled:cursor-not-allowed"
                  />
                  <label className="mt-2 flex w-fit cursor-pointer items-center gap-2.5 font-body text-xs text-ink/55 hover:text-ink transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.dateUndecided}
                      onChange={(e) => setFormData((prev) => ({ ...prev, dateUndecided: e.target.checked, date: e.target.checked ? "" : prev.date }))}
                      className="h-4 w-4 rounded-sm accent-[var(--color-gold)]"
                    />
                    Not sure yet
                  </label>
                </div>
                
                {/* Venue / Location */}
                <div className="flex flex-col gap-2 relative group">
                  <label className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 group-focus-within:text-gold transition-colors font-semibold">
                    Venue or City *
                  </label>
                  <input 
                    type="text" 
                    required={!formData.venueUndecided}
                    disabled={formData.venueUndecided}
                    value={formData.venue}
                    onChange={(e) => setFormData((prev) => ({ ...prev, venue: e.target.value }))}
                    className="w-full bg-transparent border-b border-ink/20 pb-3 font-display text-2xl text-ink outline-none focus:border-gold transition-colors placeholder:text-ink/20 disabled:opacity-40 disabled:cursor-not-allowed"
                    placeholder="e.g. Meridian House, Washington, D.C."
                  />
                  <label className="mt-2 flex w-fit cursor-pointer items-center gap-2.5 font-body text-xs text-ink/55 hover:text-ink transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.venueUndecided}
                      onChange={(e) => setFormData((prev) => ({ ...prev, venueUndecided: e.target.checked, venue: e.target.checked ? "" : prev.venue }))}
                      className="h-4 w-4 rounded-sm accent-[var(--color-gold)]"
                    />
                    Still looking for a venue
                  </label>
                </div>

                {/* Guest Count Selector */}
                <div className="flex flex-col gap-3 pt-2">
                  <label className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 font-semibold">
                    Estimated Guest Count *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      "Under 50 Guests",
                      "50 – 125 Guests",
                      "125 – 200 Guests",
                      "200+ Guests"
                    ].map(count => (
                      <button
                        type="button"
                        key={count}
                        onClick={() => setFormData((prev) => ({
                          ...prev,
                          guestCount: count,
                          investment: prev.guestCount === count ? prev.investment : ""
                        }))}
                        className={`p-4 border text-left text-xs font-body transition-all rounded-sm flex items-center justify-between ${
                          formData.guestCount === count
                            ? 'border-ink bg-ink text-ivory shadow-sm'
                            : 'border-ink/20 hover:border-ink/50 text-ink bg-ivory'
                        }`}
                      >
                        <span className="font-medium">{count}</span>
                        {formData.guestCount === count && <span className="text-gold text-xs font-bold">✓</span>}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              <div className="flex justify-between items-center">
                <button onClick={prevStep} className="font-body text-xs uppercase tracking-widest text-ink/50 hover:text-ink transition-colors flex items-center gap-2">
                  <span>←</span> Back
                </button>
                <Magnetic>
                  <button 
                    onClick={nextStep}
                    disabled={(!formData.venue.trim() && !formData.venueUndecided) || !formData.guestCount || (!formData.date && !formData.dateUndecided)}
                    className="bg-ink text-ivory font-body text-[10px] uppercase tracking-[0.2em] px-6 py-3 sm:px-10 sm:py-4 hover:bg-gold hover:text-ink transition-colors disabled:opacity-50 flex items-center gap-3 rounded-full"
                  >
                    Continue <span className="text-sm">→</span>
                  </button>
                </Magnetic>
              </div>
            </div>
          )}

          {/* STEP 4: Services */}
          {step === 4 && (
            <div className="step-content">
              <div className="mb-10">
                <span className="text-gold font-display text-lg mb-3 block">04</span>
                <h1 className="font-display text-4xl sm:text-5xl text-ink mb-4 leading-tight">How can we help?</h1>
                <p className="font-body text-sm text-ink/70">Select all that apply.</p>
              </div>

              <div className="flex flex-col gap-3 mb-12">
                {[
                  "Full event design & production",
                  "Floral design & installations",
                  "Décor, rentals & styling",
                  "I'm not sure yet"
                ].map(service => (
                  <label 
                    key={service}
                    className={`border p-5 cursor-pointer transition-all duration-300 flex justify-between items-center rounded-sm ${
                      formData.services.includes(service)
                        ? 'border-ink bg-ink/5 shadow-sm' 
                        : 'border-ink/20 hover:border-ink/50'
                    }`}
                  >
                    <span className="font-display text-xl text-ink">{service}</span>
                    <input 
                      type="checkbox" 
                      className="hidden"
                      checked={formData.services.includes(service)}
                      onChange={() => handleServiceToggle(service)}
                    />
                    <div className={`w-5 h-5 rounded-sm border flex items-center justify-center transition-all ${
                      formData.services.includes(service) ? 'border-ink bg-ink' : 'border-ink/30'
                    }`}>
                      {formData.services.includes(service) && (
                        <svg className="w-3 h-3 text-ivory" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <button onClick={prevStep} className="font-body text-xs uppercase tracking-widest text-ink/50 hover:text-ink transition-colors flex items-center gap-2">
                  <span>←</span> Back
                </button>
                <Magnetic>
                  <button 
                    onClick={nextStep}
                    disabled={formData.services.length === 0}
                    className="bg-ink text-ivory font-body text-[10px] uppercase tracking-[0.2em] px-6 py-3 sm:px-10 sm:py-4 hover:bg-gold hover:text-ink transition-colors disabled:opacity-50 flex items-center gap-3 rounded-full"
                  >
                    Continue <span className="text-sm">→</span>
                  </button>
                </Magnetic>
              </div>
            </div>
          )}

          {/* STEP 5: Budget (required), then vision and photos (optional), then submit */}
          {step === 5 && !reviewing && (
            <form className="step-content" onSubmit={(e) => { e.preventDefault(); if (formData.investment) setReviewing(true); }}>
              <div className="mb-10">
                <span className="text-gold font-display text-lg mb-3 block">05</span>
                <h1 className="font-display text-4xl sm:text-5xl text-ink mb-4 leading-tight">Last step: your budget and vision</h1>
              </div>

              <div className="flex flex-col gap-10 mb-12">
                {/* Investment Budget Selector (Dynamic based on Guest Count) */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 id="inquiry-budget-question" className="font-display text-2xl sm:text-[1.7rem] text-ink leading-snug">
                      What would you like to invest in florals and decor?
                    </h2>
                    {isIntimateGuestCount && (
                      <span className="font-body text-[9px] uppercase tracking-widest text-gold font-semibold bg-gold/10 px-2.5 py-0.5 rounded-full">
                        Intimate Event Pricing Unlocked
                      </span>
                    )}
                  </div>

                  <p className="font-body text-sm text-ink/65">
                    Separate from your venue, catering, photography and attire.
                  </p>

                  <div className="flex flex-col gap-2.5" role="group" aria-labelledby="inquiry-budget-question">
                    {(isIntimateGuestCount
                      ? [
                          { tier: "$4,000 – $10,000", label: "Intimate Gathering / Micro-Celebration", sub: "Designed specifically for gatherings under 50 guests" },
                          { tier: "$10,000 – $20,000", label: "Elevated Intimate Styling", sub: "Bespoke ceremony arch + full tablescape installations" },
                          { tier: "$20,000+", label: "Full Production Micro-Experience", sub: "High-touch immersive transformation" }
                        ]
                      : INQUIRY_INVESTMENTS
                    ).map(item => (
                      <button
                        type="button"
                        key={item.tier}
                        onClick={() => setFormData((prev) => ({ ...prev, investment: item.tier }))}
                        aria-pressed={formData.investment === item.tier}
                        className={`p-4 rounded-sm border text-left transition-all flex items-center justify-between ${
                          formData.investment === item.tier 
                            ? 'border-ink bg-ink text-ivory shadow-md' 
                            : 'border-ink/20 text-ink hover:border-ink/60 bg-ivory'
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className={`font-display text-lg ${formData.investment === item.tier ? 'text-gold' : 'text-ink font-semibold'}`}>
                              {item.tier}
                            </span>
                            <span className="font-body text-xs opacity-80">for florals &amp; decor</span>
                          </div>
                          <p className={`font-body text-[11px] mt-0.5 ${formData.investment === item.tier ? 'text-ivory/70' : 'text-ink/55'}`}>
                            <span className="font-semibold">{item.label}</span> · {item.sub}
                          </p>
                        </div>
                        {formData.investment === item.tier && <span className="text-gold font-bold">✓</span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Vision Textarea (optional, after the required budget) */}
                <div className="flex flex-col gap-2 relative group">
                  <h2 className="font-display text-2xl sm:text-[1.7rem] text-ink leading-snug">What do you want the room to remember?</h2>
                  <p className="font-body text-sm text-ink/65 mb-2">A few words are enough. We will develop the details together.</p>
                  <label className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 group-focus-within:text-gold transition-colors font-semibold">
                    The feeling, colors, or details (Optional)
                  </label>
                  <textarea 
                    rows={3}
                    value={formData.vision}
                    onChange={(e) => setFormData((prev) => ({ ...prev, vision: e.target.value }))}
                    className="w-full bg-ink/5 border border-ink/10 p-4 font-body text-base text-ink outline-none focus:border-gold focus:bg-transparent transition-colors placeholder:text-ink/30 resize-none rounded-sm"
                    placeholder="Candlelit, sculptural, romantic, filled with movement..."
                  />
                </div>

                {/* File Upload / Inspiration Images */}
                <div className="flex flex-col gap-3">
                  <label className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 font-semibold">
                    Inspiration Images (Optional)
                  </label>
                  <label className="border border-ink/20 hover:border-gold hover:text-gold transition-all rounded-full px-6 py-2.5 flex items-center justify-center gap-2 cursor-pointer bg-transparent max-w-max text-ink/60 group">
                    <span className="text-xl font-light leading-none group-hover:scale-110 transition-transform mb-0.5">+</span>
                    <span className="font-body text-[10px] uppercase tracking-[0.2em] font-semibold">Upload Photos</span>
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*, image/heic"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files) {
                          const newFiles = Array.from(e.target.files);
                          setAttachments(prev => [...prev, ...newFiles].slice(0, 5)); // Limit to 5
                        }
                      }}
                    />
                  </label>
                  
                  {attachments.length > 0 && (
                    <div className="flex flex-col gap-2 mt-2">
                      {attachments.map((file, i) => (
                        <div key={i} className="flex items-center justify-between bg-ink text-ivory px-4 py-2 rounded-sm text-xs font-body">
                          <span className="truncate max-w-[200px]">{file.name}</span>
                          <button 
                            type="button" 
                            onClick={() => setAttachments(prev => prev.filter((_, idx) => idx !== i))}
                            className="text-ivory/60 hover:text-ivory uppercase tracking-widest text-[9px]"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>


              </div>

              <div className="flex flex-col gap-8 mb-12">
                <div className="flex flex-col gap-2 relative group">
                  <label htmlFor="inquiry-source" className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 group-focus-within:text-gold transition-colors font-semibold">
                    How did you hear about us?
                  </label>
                  <select 
                    id="inquiry-source"
                    value={formData.source}
                    onChange={(e) => setFormData((prev) => ({ ...prev, source: e.target.value }))}
                    className="w-full bg-transparent border-b border-ink/20 pb-3 font-body text-sm text-ink outline-none focus:border-gold transition-colors cursor-pointer"
                  >
                    <option value="" disabled>Select one...</option>
                    <option value="instagram">Instagram</option>
                    <option value="facebook">Facebook</option>
                    <option value="pinterest">Pinterest</option>
                    <option value="planner-referral">Planner or Venue Referral</option>
                    <option value="word-of-mouth">Word of Mouth / Friend</option>
                    <option value="google">Google Search</option>
                    <option value="weddingwire-theknot">WeddingWire / The Knot</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              {submitError && (
                <p className="font-body text-xs text-red-700 bg-red-50 border border-red-100 px-4 py-3" role="alert">
                  {submitError}
                </p>
              )}

              <div className="flex justify-between items-center gap-4 mt-4">
                <button type="button" onClick={prevStep} className="shrink-0 font-body text-xs uppercase tracking-widest text-ink/50 hover:text-ink transition-colors flex items-center gap-2">
                  <span>←</span> Back
                </button>
                <Magnetic>
                  <button 
                    type="submit"
                    disabled={!formData.investment}
                    className="bg-ink text-ivory font-body text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] px-5 py-3 sm:px-10 sm:py-4 hover:bg-gold hover:text-ink transition-colors flex items-center gap-3 rounded-full shadow-lg text-left disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    Review &amp; Send <span className="text-sm">→</span>
                  </button>
                </Magnetic>
              </div>

            </form>
          )}

          {/* REVIEW: one last look at how we will reach them before anything sends (Irene, Dec 4 2026). */}
          {step === 5 && reviewing && (
            <form className="step-content" onSubmit={submitForm}>
              <div className="mb-10">
                <h1 className="font-display text-4xl sm:text-5xl text-ink mb-4 leading-tight">Before you send</h1>
                <p className="font-body text-sm text-ink/70">Please check how we can reach you. Irene will follow up here.</p>
              </div>

              <dl className="border border-ink/15 rounded-sm divide-y divide-ink/10 mb-6">
                {[
                  { label: "Name", value: formData.name.trim() },
                  { label: "Email", value: formData.email.trim() },
                  { label: "Phone", value: formData.phone.trim() },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 p-4">
                    <div className="min-w-0">
                      <dt className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/50 font-semibold">{row.label}</dt>
                      <dd className="font-display text-xl text-ink break-all">{row.value}</dd>
                    </div>
                    <button type="button" onClick={() => { setReviewing(false); setStep(1); }} className="shrink-0 font-body text-xs uppercase tracking-widest text-ink/60 underline underline-offset-4 hover:text-gold">
                      Edit
                    </button>
                  </div>
                ))}
              </dl>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 font-body text-sm text-ink/75 mb-10">
                {[
                  { label: "Celebration", value: formData.celebrationType, step: 2 },
                  { label: "Date", value: formData.dateUndecided ? "Not sure yet" : readableDate(formData.date), step: 3 },
                  { label: "Venue", value: formData.venueUndecided ? "Still looking" : formData.venue, step: 3 },
                  { label: "Guests", value: formData.guestCount, step: 3 },
                  { label: "Services", value: formData.services.join(", "), step: 4 },
                  { label: "Florals & decor", value: formData.investment, step: 5 },
                ].map((row) => (
                  <div key={row.label}>
                    <dt className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/45 font-semibold">{row.label}</dt>
                    <dd>
                      {row.value || "Not given"}{" "}
                      <button type="button" onClick={() => { setReviewing(false); setStep(row.step); }} className="font-body text-[11px] text-ink/50 underline underline-offset-2 hover:text-gold">
                        edit
                      </button>
                    </dd>
                  </div>
                ))}
              </dl>

              {submitError && (
                <p className="font-body text-xs text-red-700 bg-red-50 border border-red-100 px-4 py-3 mb-6" role="alert">
                  {submitError}
                </p>
              )}

              <div className="flex justify-between items-center gap-4">
                <button type="button" onClick={() => setReviewing(false)} className="shrink-0 font-body text-xs uppercase tracking-widest text-ink/50 hover:text-ink transition-colors flex items-center gap-2">
                  <span>←</span> Back
                </button>
                <Magnetic>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-ink text-ivory font-body text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] px-5 py-3 sm:px-10 sm:py-4 hover:bg-gold hover:text-ink transition-colors flex items-center gap-3 rounded-full shadow-lg text-left disabled:opacity-60 disabled:cursor-wait"
                  >
                    {isSubmitting ? "Sending..." : "Send Inquiry"} <span className="text-sm">↗</span>
                  </button>
                </Magnetic>
              </div>
              <p className="font-body text-[9px] text-ink/50 text-right mt-4">
                Your details remain strictly confidential with Irene and our team.
              </p>
            </form>
          )}

        </div>
      </div>
    </main>
  );
}
