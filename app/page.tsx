import Link from "next/link";
export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">Zajednički run, bez grupnog chata</p>
      <h1>Tempo koji radi za sve.</h1>
      <p className="intro">Dogovorite mjesto, vrijeme i tempo u jednoj jednostavnoj pozivnici.</p>
      <div className="invite-example" aria-label="Primjer pozivnice">
        <p>
          Trčimo <u>subotu, 17. 5.</u> u <u>8:00</u>.
        </p>
        <p>
          Plan je prijeći <u>5,5 km</u>.
        </p>
        <p>
          Nalazimo se <u>kod Jaruna</u>.
        </p>
        <small>5:45–6:00 /km</small>
      </div>
      <Link className="button" href="/create">
        Stvori run
      </Link>
    </section>
  );
}
