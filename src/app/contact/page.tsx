import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact GTA 6 Claims",
  description: "How to reach GTA 6 Claims: corrections, new claims, privacy requests and everything else.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <section className="section legal">
      <div className="wrap">
        <h1>Contact</h1>
        <p>
          The fastest way to reach us depends on what you need. We read everything and usually reply
          within a few days.
        </p>

        <h2>Correct a verdict or send a new claim</h2>
        <p>
          Use the <Link href="/submit/">submit form</Link>. You can attach a screenshot or a link to a
          clip, and we&apos;ll credit you if your proof changes a verdict.
        </p>

        <h2>Report a GTA 6 bug for the status page</h2>
        <p>
          Tell us your console, what happened and when, through the <Link href="/submit/">submit form</Link>.
          Known issues are listed on the <Link href="/status/">status page</Link>.
        </p>

        <h2>Everything else</h2>
        <p>
          Press, partnerships, or anything that doesn&apos;t fit above: email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>

        <h2>Privacy requests</h2>
        <p>
          To see, correct or delete anything we hold about you, see our{" "}
          <Link href="/privacy/">privacy page</Link>.
        </p>
      </div>
    </section>
  );
}
