import Link from "next/link";
import { PrivacyContact, StaticPage } from "../../components/StaticPage";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Politika privatnosti",
  description:
    "Saznaj koje podatke organiziRUN koristi za pozivnice i prijave, tko vidi tvoje podatke i kada pozivnica prestaje biti dostupna.",
});

export default function Privacy() {
  return (
    <StaticPage title="Politika privatnosti">
      <p>
        Za organiziRUN ti ne treba korisnički račun. Pozivnicu može otvoriti svatko tko ima
        poveznicu, pa je podijeli samo s ekipom s kojom želiš trčati.
      </p>
      <section>
        <h2>Tko je odgovoran za podatke?</h2>
        <p>
          Voditelj obrade je <strong>Silvio Kovačić</strong>. Za pitanja o privatnosti i
          ostvarivanje svojih prava piši na <PrivacyContact />.
        </p>
      </section>
      <section>
        <h2>Koje podatke prikupljamo?</h2>
        <p>
          Za izradu pozivnice trebamo datum i vrijeme trčanja, vremensku zonu, mjesto okupljanja,
          udaljenost i odabrani pomak tempa. Napomenu možeš dodati po želji.
        </p>
        <p>
          Za organizaciju i prijavu potrebni su nadimak i tempo laganog trčanja. Sustav bilježi i
          vrijeme prijave te dodjeljuje identifikatore pozivnici i sudionicima. Ime, prezime i
          adresu e-pošte ne tražimo.
        </p>
        <p>
          Ako želiš, uz prijavu možeš spremiti svoje osobne rekorde (PB) na 5 km, 10 km,
          polumaratonu i maratonu. Rekordi nisu vidljivi drugima putem pozivnice i ne utječu na
          preporučeni tempo.
        </p>
      </section>
      <section>
        <h2>Što vidi osoba s poveznicom?</h2>
        <p>
          Svatko s poveznicom, čak i bez prijave, može vidjeti dogovoreni termin, mjesto,
          udaljenost, napomenu, nadimke i tempo trkača te preporuku za grupu. Preglednik uz te
          podatke prima i vrijeme prijave i identifikator svakog sudionika.
        </p>
        <p>
          Poveznicu je moguće proslijediti. Odaberi nadimak po kojem te ekipa prepoznaje i izostavi
          privatne adrese, zdravstvene podatke i tuđe osobne podatke iz napomene.
        </p>
      </section>
      <section>
        <h2>Zašto obrađujemo podatke i na kojoj osnovi?</h2>
        <p>
          Naš je legitimni interes omogućiti dogovor trčanja, prikaz prijava i preporuku tempa te
          zaštititi uslugu od zlouporabe. Pritom uzimamo u obzir tvoja prava i interese (čl. 6. st.
          1. t. (f){" "}
          <a href="https://eur-lex.europa.eu/legal-content/HR/TXT/?uri=CELEX:32016R0679">
            Opće uredbe o zaštiti podataka
          </a>
          , GDPR).
        </p>
        <p>
          Kad se prijave barem dva trkača, prijedlog tempa temelji se na najsporijem unesenom
          laganom tempu i pomaku koji odabere organizator. Ekipa sama odlučuje kojim će tempom
          trčati. Preporuka ne utječe na mogućnost prijave.
        </p>
        <p>
          Analitika se temelji na tvojoj privoli (čl. 6. st. 1. t. (a) GDPR-a). Možeš je odbiti ili
          povući u bilo kojem trenutku u <Link href="/cookies#postavke">postavkama kolačića</Link>.
          Povlačenje ne utječe na zakonitost obrade prije povlačenja.
        </p>
        <p>
          Ako nam se javiš radi ostvarivanja prava, tvoju adresu e-pošte i sadržaj zahtjeva
          koristimo za provjeru zahtjeva i odgovor u skladu sa zakonskim obvezama (čl. 6. st. 1. t.
          (c) GDPR-a).
        </p>
      </section>
      <section>
        <h2>Koliko dugo čuvamo podatke?</h2>
        <p>
          Pozivnica i prijave prestaju biti dostupne <strong>24 sata nakon početka trčanja</strong>.
          Sustav zatim briše pozivnicu, prijave i osobne rekorde iz baze pri sljedećem automatskom
          čišćenju. Čišćenje se u pravilu pokreće svakih sat vremena. Tehničke poteškoće mogu
          odgoditi brisanje.
        </p>
        <p>
          Zapis o prijavi na tvom uređaju može ostati i nakon isteka pozivnice. Više o trajanju i
          brisanju tih zapisa pročitaj na stranici <Link href="/cookies">Kolačići</Link>.
        </p>
      </section>
      <section>
        <h2>Tko još obrađuje podatke?</h2>
        <p>
          Za rad usluge koristimo Hetzner za poslužitelj, Supabase za bazu podataka i Cloudflare za
          isporuku i zaštitu stranice. Voditelj obrade i pružatelji tehničkih usluga mogu pristupiti
          podacima u mjeri potrebnoj za rad, održavanje i sigurnost usluge.
        </p>
        <p>
          Pri otvaranju stranice poslužitelji obrađuju tehničke podatke poput IP adrese, vremena
          zahtjeva i podataka o pregledniku. Preglednik učitava fontove s Googleovih poslužitelja
          (Google Fonts) neovisno o izboru analitike. Google Analytics koristi se samo uz privolu.
        </p>
        <p>
          Pojedini pružatelji mogu obrađivati podatke izvan Europskog gospodarskog prostora,
          uključujući SAD. Ovisno o prijenosu, zaštita se temelji na odluci o primjerenosti ili
          standardnim ugovornim klauzulama. Više o zaštitnim mjerama objavljuju{" "}
          <a href="https://policies.google.com/privacy/frameworks?hl=hr">Google</a>,{" "}
          <a href="https://www.cloudflare.com/trust-hub/gdpr/">Cloudflare</a> i{" "}
          <a href="https://supabase.com/legal/dpa">Supabase</a>. Za pojedinosti ili primjerak
          primjenjivih mjera možeš se obratiti voditelju obrade.
        </p>
      </section>
      <section>
        <h2>Koja su tvoja prava?</h2>
        <p>
          Možeš zatražiti pristup svojim podacima, njihov ispravak ili brisanje, ograničenje obrade
          te, kada su ispunjeni zakonski uvjeti, prijenos podataka.
        </p>
        <p>
          <strong>Imaš pravo prigovoriti obradi koja se temelji na legitimnom interesu.</strong>
        </p>
        <p>
          Zahtjev ili prigovor pošalji na <PrivacyContact />. Ako se zahtjev odnosi na tvoju
          prijavu, navedi nadimak i termin trčanja. Nemoj slati pristupne kodove ni podatke drugih
          trkača.
        </p>
        <p>
          Ako smatraš da su ti povrijeđena prava, možeš podnijeti pritužbu{" "}
          <a href="https://azop.hr/zahtjev-za-utvrdivanje-povrede-prava/">
            Agenciji za zaštitu osobnih podataka (AZOP)
          </a>
          .
        </p>
      </section>
      <section>
        <h2>Promjene politike</h2>
        <p>
          Ako se način obrade podataka promijeni, ovdje ćemo objaviti ažuriranu politiku i datum
          izmjene.
        </p>
      </section>
    </StaticPage>
  );
}
