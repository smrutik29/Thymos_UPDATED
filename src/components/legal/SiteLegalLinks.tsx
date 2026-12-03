import { Fragment } from "react";
import clsx from "clsx";
import { PrivacyChoices } from "./PrivacyChoices";

/**
 * The legal row from the bottom of every static thymoshealth.com page (`.footer-legal-row`
 * in public/*.html), for Next.js pages. Keep labels, order and targets in step with it.
 */
const LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/thymos-terms-of-service.dc.html" },
  { label: "Privacy Policy", href: "/thymos-privacy-policy.dc.html" },
  { label: "Notice of Privacy Practices", href: "/notice-of-privacy-practices.html" },
  { label: "WA Health Data Privacy Policy", href: "/washington-consumer-health-data-privacy-policy.html" },
  { label: "Account Deletion", href: "/account-deletion.html" },
];

const Separator = () => (
  <span aria-hidden="true" className="opacity-50">
    |
  </span>
);

export function SiteLegalLinks({ className }: { className?: string }) {
  return (
    <nav aria-label="Legal" className={clsx("flex flex-wrap items-center gap-x-2 gap-y-1", className)}>
      {LEGAL_LINKS.map((link) => (
        <Fragment key={link.href}>
          <a href={link.href} className="underline underline-offset-2">
            {link.label}
          </a>
          <Separator />
        </Fragment>
      ))}
      <PrivacyChoices className="underline underline-offset-2" />
      <Separator />
      <span>&copy; {new Date().getFullYear()} Thymos Health. All rights reserved.</span>
    </nav>
  );
}
