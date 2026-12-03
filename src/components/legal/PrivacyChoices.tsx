"use client";

import { useRef, useState } from "react";
import clsx from "clsx";

/**
 * "Your Privacy Choices" link + modal for Next.js pages, matching the static site's footer
 * modal (public/thymos-homepage.dc.html). Both persist to the same cookie — the source of
 * truth other scripts check before firing marketing/analytics tags — with localStorage as a
 * fallback, so a choice made here holds across the whole site.
 */
const CHOICE_KEY = "thymos_do_not_sell";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const CATEGORIES = [
  {
    title: "Marketing",
    body: "These technologies are used by advertisers to serve ads that are relevant to your interests.",
  },
  {
    title: "Functional",
    body: "These technologies enable us to analyze usage behavior in order to measure and improve performance.",
  },
  {
    title: "Essential",
    body: "These technologies are required to activate the core functionality of our service.",
  },
];

function readChoice(): boolean {
  const match = document.cookie.match(new RegExp(`(?:^|; )${CHOICE_KEY}=([^;]*)`));
  if (match) return decodeURIComponent(match[1]) === "true";
  try {
    return localStorage.getItem(CHOICE_KEY) === "true";
  } catch {
    return false;
  }
}

function persistChoice(doNotSell: boolean) {
  document.cookie = `${CHOICE_KEY}=${doNotSell}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
  try {
    localStorage.setItem(CHOICE_KEY, String(doNotSell));
  } catch {
    /* localStorage unavailable — the cookie still carries the preference */
  }
}

export function PrivacyChoices({ className }: { className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [doNotSell, setDoNotSell] = useState(false);

  // Read on open, not on mount: the switch is only visible in the dialog, and this also
  // picks up a choice made on another page since this one loaded.
  const open = () => {
    setDoNotSell(readChoice());
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  const toggle = () => {
    const next = !doNotSell;
    setDoNotSell(next);
    persistChoice(next);
  };

  return (
    <>
      <button type="button" onClick={open} className={clsx("cursor-pointer", className)}>
        Your Privacy Choices
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="privacyChoicesTitle"
        aria-describedby="privacyChoicesDesc"
        // Clicking the backdrop (the dialog element itself, outside the panel) closes it.
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto w-[min(560px,calc(100vw-48px))] rounded-2xl bg-[#f8f5f0] p-0 text-left text-[#034152] shadow-2xl backdrop:bg-[rgba(18,28,26,0.55)] backdrop:backdrop-blur-[3px]"
      >
        <div className="relative p-7 sm:p-8">
          <button
            type="button"
            onClick={close}
            aria-label="Close privacy settings"
            className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#034152] hover:bg-[rgba(3,65,82,0.08)]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>

          <h2 id="privacyChoicesTitle" className="pr-10 font-heading text-[22px] font-semibold">
            Privacy Settings
          </h2>
          <p id="privacyChoicesDesc" className="mt-2 text-[14px] leading-[1.55] text-[rgba(3,65,82,0.66)]">
            Here you can find information about the categories of personal information we collect and the purposes for which information may be used.
          </p>

          <div className="mt-5 grid gap-3">
            {CATEGORIES.map((c) => (
              <div key={c.title} className="rounded-xl border border-[rgba(3,65,82,0.14)] bg-[#fbfaf6] p-4">
                <h3 className="text-[15px] font-semibold">{c.title}</h3>
                <p className="mt-1 text-[13px] leading-[1.5] text-[rgba(3,65,82,0.66)]">{c.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span id="privacyChoicesToggleLabel" className="text-[14px] font-medium">
                Do not sell my personal information
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={doNotSell}
                aria-labelledby="privacyChoicesToggleLabel"
                onClick={toggle}
                className={clsx(
                  "relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors",
                  doNotSell ? "bg-[#25a08c]" : "bg-[#f25630]",
                )}
              >
                <span
                  className={clsx(
                    "absolute top-0.5 left-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-white transition-transform",
                    doNotSell && "translate-x-5",
                  )}
                >
                  {doNotSell ? (
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#25a08c]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                      <polyline points="4 12 9 17 20 6" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#f25630]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                      <line x1="5" y1="5" x2="19" y2="19" />
                      <line x1="19" y1="5" x2="5" y2="19" />
                    </svg>
                  )}
                </span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                persistChoice(doNotSell);
                close();
              }}
              className="cursor-pointer rounded-full bg-[#034152] px-6 py-2.5 text-[14px] font-semibold text-white hover:opacity-90"
            >
              OK
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
