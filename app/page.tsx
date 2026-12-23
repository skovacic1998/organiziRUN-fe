import Link from "next/link";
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
          <p className="eyebrow">Tempo koji radi za sve.</p>
          <h1>Organiziraj trčanje s ekipom.</h1>
          <p className="intro">
            Dogovori mjesto, vrijeme i udaljenost u jednoj pozivnici. Podijeli je s ekipom, a
            organiziRUN će predložiti zajednički tempo.
          </p>
          <Link className="button" href="/create">
            Stvori pozivnicu za trčanje
          </Link>
        </div>
        <div className="invite-example">
          <h2 className="eyebrow">Primjer pozivnice</h2>
          <p>
            Trčimo u <u>subotu, 17. 5.</u> u <u>8:00</u>.
          </p>
          <p>
            Plan je prijeći <u>5,5 km</u>.
          </p>
          <p>
            Nalazimo se <u>kod Jaruna</u>.
          </p>
          <small>5:45–6:00 min/km</small>
        </div>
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
