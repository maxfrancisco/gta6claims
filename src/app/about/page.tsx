import type { Metadata } from "next";
import Link from "next/link";
import { CLAIMS, countByVerdict } from "@/lib/claims";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About GTA 6 Claims",
  description: "Who runs GTA 6 Claims, why it exists, and how it's funded.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const counts = countByVerdict();
  return (
    <section className="section legal">
      <div className="wrap">
        <h1>About GTA 6 Claims</h1>
        <p>
          GTA 6 Claims checks what people say about Grand Theft Auto VI. Every rumor, leak and
          &ldquo;you can do this&rdquo; claim gets a page with a clear verdict, Confirmed, Busted or
          Unverified, an explanation in plain English, and links to the sources behind it.
        </p>

        <h2>Why this site exists</h2>
        <p>
          GTA 6 was the most anticipated game in years, and the internet filled up with fake
          gameplay clips, made-up prices, AI-upscaled &ldquo;leaked&rdquo; maps and confident claims
          that turned out to be wrong. Most sites either repeated them or buried the answer in long
          articles. We wanted one place where you can look up a claim and get a straight answer in
          a few seconds, with the evidence one click away.
        </p>
        <p>
          Right now the site covers {CLAIMS.length} claims: {counts.CONFIRMED} confirmed,{" "}
          {counts.BUSTED} busted and {counts.UNVERIFIED} still open. We also run a{" "}
          <Link href="/status/">GTA 6 status page</Link> that tracks patches, known bugs and how the
          game runs on each console.
        </p>

        <h2>Who runs it</h2>
        <p>
          GTA 6 Claims is an independent fan project run from Fort Lauderdale, Florida, a short
          drive from the real places that inspired Leonida and Vice City. It started as a
          real-versus-game photo project, and our own photos of the real Florida locations still
          appear on the site.
        </p>

        <h2>How we decide verdicts</h2>
        <p>
          Every verdict follows the same rules, from which sources count to how we handle
          corrections. Read them on <Link href="/how-we-verify/">How we verify claims</Link>.
        </p>

        <h2>Independence and funding</h2>
        <p>
          We&apos;re not affiliated with, endorsed by or paid by Rockstar Games, Take-Two
          Interactive, Sony or Microsoft. The site may show ads to cover its costs. Advertisers have
          no say over verdicts.
        </p>

        <h2>Get in touch</h2>
        <p>
          Found a mistake, or have proof that changes a verdict? <Link href="/submit/">Submit it</Link>{" "}
          or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </section>
  );
}
