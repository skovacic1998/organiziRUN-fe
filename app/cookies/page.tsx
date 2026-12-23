import { StaticPage } from "../../components/StaticPage";
export default function Cookies() {
  return (
    <StaticPage title="Kolačići">
      <p>
        Koristimo localStorage kako bismo zapamtili odabranu temu, pristanak na analitiku i vašu
        prijavu na pojedini run.
      </p>
      <p>Analitički kolačići učitavaju se samo ako ih izričito prihvatite u banneru.</p>
    </StaticPage>
  );
}
