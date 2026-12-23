import Link from "next/link";
import { CookieSettings } from "../../components/CookieBanner";
import { PrivacyContact, StaticPage } from "../../components/StaticPage";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  path: "/cookies",
  title: "Kolačići i lokalna pohrana",
  description:
    "Prihvati ili odbij analitičke kolačiće i saznaj kako organiziRUN pamti odabranu temu i prijavu na trčanje u tvojem pregledniku.",
});

export default function Cookies() {
  return (
    <StaticPage title="Kolačići">
      <p>
        Google Analytics služi za statistiku korištenja. Sve funkcije organiziRUN-a dostupne su i
        bez analitike.
      </p>
      <CookieSettings />
      <section>
        <h2>Što ostaje u pregledniku?</h2>
        <p>
          Kolačići su mali zapisi koje preglednik može poslati poslužitelju. Za pamćenje tvojih
          postavki i prijava koristimo lokalnu pohranu preglednika (<code>localStorage</code>).
          Preglednik te zapise ne šalje automatski uz svaki zahtjev.
        </p>
        <ul>
          <li>
            <strong>Tema.</strong> <code>organizirun-theme</code> pamti svijetli ili tamni prikaz
            dok ne promijeniš temu ili obrišeš podatke stranice.
          </li>
          <li>
            <strong>Izbor analitike.</strong> <code>organizirun-analytics</code> pamti prihvaćanje
            ili odbijanje dok ne promijeniš izbor ili obrišeš podatke stranice.
          </li>
          <li>
            <strong>Prijava na trčanje.</strong> Zapis <code>organizirun-participant-…</code> vezan
            je uz pojedinu pozivnicu. Sadrži nadimak i može sadržavati identifikator sudionika,
            pristupni kod ili vrijeme isteka. Tako na istom uređaju prepoznajemo tvoju prijavu.
            Zapis uklanjamo kad otvoriš pozivnicu i utvrdimo da je istekla ili više ne postoji. Ako
            je ne otvoriš ponovno, zapis može ostati dok ga ne obrišeš.
          </li>
        </ul>
      </section>
      <section>
        <h2>Što mjeri Google Analytics?</h2>
        <p>
          Uz privolu koristimo Google Analytics 4 (GA4) za statistiku stvaranja i otvaranja
          pozivnica, kopiranja poveznica i prijava na trčanje. Događajima koje šaljemo ne dodajemo
          nadimak, tempo, osobne rekorde, mjesto, napomenu ni kod pozivnice.
        </p>
        <p>
          Google može obrađivati podatke o uređaju i pregledniku, IP adresu pri povezivanju i
          identifikatore kolačića. Kolačić <code>_ga</code> služi razlikovanju posjetitelja, a{" "}
          <code>_ga_…</code> pamti podatke o sesiji. Prema{" "}
          <a href="https://support.google.com/analytics/answer/11397207?hl=hr">
            Googleovim zadanim postavkama
          </a>{" "}
          oba mogu trajati do dvije godine. Rok se može obnoviti pri novom posjetu.
        </p>
        <p>
          Kad odbiješ analitiku, zaustavljamo daljnje slanje događaja i uklanjamo analitičke
          kolačiće koje je organiziRUN postavio na svojoj domeni. To ne briše ranije poslane
          podatke. Njihovo čuvanje ovisi o{" "}
          <a href="https://support.google.com/analytics/answer/7667196?hl=hr">postavkama GA4</a>.
        </p>
      </section>
      <section>
        <h2>Kako promijeniti ili izbrisati postavke?</h2>
        <p>
          Na dnu svake stranice odaberi „Kolačići” pa u <a href="#postavke">postavkama kolačića</a>{" "}
          prihvati ili odbij analitiku. Izbor vrijedi za ovaj preglednik na ovom uređaju. Ako
          preglednik blokira pohranu, izbor vrijedi samo dok je stranica otvorena.
        </p>
        <p>
          U postavkama preglednika možeš izbrisati kolačiće i podatke stranice organiziRUN. Time
          uklanjaš i lokalne zapise o prijavama. Sama prijava ostaje na pozivnici do isteka ili
          brisanja na poslužitelju.
        </p>
      </section>
      <section>
        <h2>Pitanja o privatnosti</h2>
        <p>
          Voditelj obrade je Silvio Kovačić. Piši na <PrivacyContact /> ili pročitaj{" "}
          <Link href="/privacy">politiku privatnosti</Link> za više o svojim pravima.
        </p>
      </section>
    </StaticPage>
  );
}
