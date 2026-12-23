import { StaticPage } from "../../components/StaticPage";
export default function Privacy() {
  return (
    <StaticPage title="Privatnost">
      <p>
        organiziRUN prikuplja samo podatke potrebne za dogovor konkretnog runa: podatke pozivnice,
        nadimak, easy pace i dobrovoljno unesene PB-jeve.
      </p>
      <p>
        PB-jevi nisu javni. Podaci runa i prijava postaju nedostupni 24 sata nakon početka runa.
      </p>
      <p>
        Ako prihvatite analitiku, koristimo GA4 za anonimne događaje korištenja; ne šaljemo nadimke,
        paceove, lokacije, napomene ni token pozivnice.
      </p>
    </StaticPage>
  );
}
