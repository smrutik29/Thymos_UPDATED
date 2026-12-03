import type { Metadata } from "next";
import { SiteLegalLinks } from "@/components/legal/SiteLegalLinks";
import { Logo } from "@/components/quiz/primitives/Logo";
import { APP_NAME, STORE_BADGES } from "@/lib/referral-landing/content";
import { StoreBadges } from "../../r/[code]/StoreBadges";

/**
 * Patient visit link from appointment emails: `https://thymoshealth.com/visit/<appointmentId>`.
 *
 * On a phone with the app installed, App Links / Universal Links open the app instead
 * (see public/.well-known). This page is only the fallback for a laptop or a phone
 * without the app. The id is an appointment id, so the page never reads, shows or
 * logs it, and never calls the backend.
 */

export const metadata: Metadata = {
  title: `Open your visit in the app | ${APP_NAME}`,
  robots: { index: false, follow: false },
};

const STEPS = [
  {
    title: `Open the ${APP_NAME} app on your phone`,
    body: "Sign in with the account you used to book the visit.",
  },
  {
    title: "Go to your upcoming visits",
    body: "Your visit is listed with its date and time.",
  },
  {
    title: "Tap Join Call",
    body: "The button is ready when your visit is about to start.",
  },
];

export default function VisitLinkPage() {
  return (
    <main className="flex flex-1 flex-col items-center bg-page px-4 py-6 sm:py-10">
      <article className="w-full max-w-[560px] rounded-card bg-card-white px-7 py-10 shadow-card sm:px-12">
        <header className="flex flex-col items-center gap-5 text-center">
          <a href="/" aria-label={`${APP_NAME} home`}>
            <Logo variant="green" />
          </a>
          <h1 className="font-heading text-[24px] font-bold leading-[1.2] text-ink sm:text-[28px]">
            Open your visit in the {APP_NAME} app
          </h1>
          <p className="text-[15px] leading-[1.6] text-ink-muted-2 sm:text-[17px]">
            Video visits take place in the app. Open this link on your phone where the app is
            installed, or follow these steps.
          </p>
        </header>

        <ol className="mt-8 flex flex-col gap-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-card-green font-heading text-[15px] font-semibold text-ink"
              >
                {i + 1}
              </span>
              <div>
                <h2 className="font-heading text-[16px] font-semibold text-ink">{step.title}</h2>
                <p className="mt-1 text-[15px] leading-[1.55] text-ink-muted-2">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <section aria-labelledby="get-the-app-heading" className="mt-8">
          <h2
            id="get-the-app-heading"
            className="text-center font-heading text-[19px] font-bold text-ink"
          >
            Get the app
          </h2>
          <div className="mt-4">
            <StoreBadges badges={STORE_BADGES} />
          </div>
        </section>

        <footer className="mt-8 border-t border-option-border pt-6 text-center text-[12px] leading-[1.6] text-ink-muted">
          <SiteLegalLinks className="justify-center" />
        </footer>
      </article>
    </main>
  );
}
