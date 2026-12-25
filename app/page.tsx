import Link from "next/link";
import { InviteExample } from "../components/InviteExample";
import { pageMetadata, siteName, siteUrl } from "../lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "Organiziraj zajedničko trčanje s ekipom",
  description:
    "Dogovori mjesto, vrijeme i udaljenost u jednoj pozivnici. Kad se ekipa prijavi, organiziRUN predlaže zajednički tempo trčanja.",
});

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl.href,
  inLanguage: "hr",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }}
      />
      <section className="hero">
        <div>
          <h1>
            Različit tempo. <span>Ista ekipa.</span>
          </h1>
          <p className="hero-lead">
            Tebi je lagano 5:15. Prijatelju 6:30.
            <br />
            Svejedno možete trčati zajedno.
          </p>
          <p className="intro">
            Pošalji ekipi pozivnicu za trčanje, a organiziRUN će vam predložiti zajednički tempo.
          </p>
          <Link className="button" href="/create">
            Organiziraj trčanje
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 12h16m-7-7 7 7-7 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <p className="hero-note">Bez registracije. Bez instalacije.</p>
        </div>
        <InviteExample />
      </section>
      <section className="pace-steps">
        <h2>Kako dogovaramo tempo?</h2>
        <ol>
          <li>Odaberi kada i gdje trčite te koliko kilometara planirate.</li>
          <li>Pošalji poveznicu ekipi. Svatko upisuje nadimak i svoj tempo laganog trčanja.</li>
          <li>Čim se prijave dva trkača, organiziRUN predlaže tempo za cijelu ekipu.</li>
        </ol>
      </section>
    </>
  );
}
