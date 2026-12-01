import type { Metadata } from "next";
import Link from "next/link";
import VerdictStamp from "@/components/VerdictStamp";
import { VERDICT_BLURB } from "@/lib/claims";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How we verify GTA 6 claims",
  description: "What Confirmed, Busted and Unverified mean on GTA 6 Claims, which sources we trust, and how we correct mistakes.",
  alternates: { canonical: "/how-we-verify/" },
};

export default function HowWeVerifyPage() {
  return (
    <section className="section legal">
      <div className="wrap">
        <h1>How we verify claims</h1>
        <p>
          Every claim on GTA 6 Claims gets one of three verdicts. This page explains what each one
          means, what evidence we accept, and what happens when we get something wrong.
        </p>

        <h2>The three verdicts</h2>
        <div className="verdict-defs">
          <div>
            <VerdictStamp verdict="CONFIRMED" />
            <p>{VERDICT_BLURB.CONFIRMED} Since launch, this also covers things players can reliably reproduce in the game.</p>
          </div>
          <div>
            <VerdictStamp verdict="BUSTED" />
            <p>{VERDICT_BLURB.BUSTED} That includes claims the released game plainly contradicts.</p>
          </div>
          <div>
            <VerdictStamp verdict="UNVERIFIED" />
            <p>
              Not confirmed or ruled out yet. We use this whenever the evidence is thin, even if a
              claim looks likely or unlikely. The write-up says which way the evidence points.
            </p>
          </div>
        </div>

        <h2>What counts as evidence</h2>
        <p>We weigh sources in this order, strongest first:</p>
        <ol>
          <li><strong>Rockstar and Take-Two:</strong> official announcements, support pages, patch notes and earnings reports.</li>
          <li><strong>Console makers:</strong> PlayStation and Xbox status pages, store listings and official blogs.</li>
          <li><strong>Established news outlets and technical testing,</strong> such as Digital Foundry&apos;s performance analysis.</li>
          <li><strong>Player guides and community findings,</strong> when several independent sources agree on something that can be reproduced in the game.</li>
        </ol>
        <p>
          A single Reddit post, social media clip or anonymous &ldquo;insider&rdquo; is never enough
          for Confirmed or Busted on its own. Viral leaks without corroboration stay Unverified.
        </p>

        <h2>What every claim page includes</h2>
        <ul>
          <li>The claim as people actually say it, and a one-line verdict.</li>
          <li>A plain-English explanation of what&apos;s true and how we know.</li>
          <li>Links to every source we relied on.</li>
          <li>The date the verdict was last checked.</li>
          <li>For open claims, how players can test it themselves.</li>
        </ul>

        <h2>Updates and corrections</h2>
        <p>
          Verdicts change when the evidence does. When a patch, an announcement or the released game
          settles a claim, we update the verdict, rewrite the explanation and change the
          &ldquo;checked&rdquo; date. Many pre-launch claims flipped this way after November 19.
        </p>
        <p>
          If you think a verdict is wrong, <Link href="/submit/">send us your evidence</Link> or
          email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We review every
          submission and credit people whose proof changes a verdict.
        </p>

        <h2>What we won&apos;t publish</h2>
        <ul>
          <li>Story spoilers presented as claims.</li>
          <li>Stolen or leaked development material.</li>
          <li>Links to pirated copies or unofficial &ldquo;early access&rdquo; offers, which are scams.</li>
        </ul>
      </div>
    </section>
  );
}
