import Link from "next/link";

export function PrivacyContact() {
  return <a href="mailto:silviokovacicofficial@gmail.com">silviokovacicofficial@gmail.com</a>;
}

export function StaticPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="static-page">
      <Link className="back" href="/">
        ← organiziRUN
      </Link>
      <h1>{title}</h1>
      <p className="policy-date">
        Ažurirano <time dateTime="2026-12-23">23. prosinca 2026.</time>
      </p>
      {children}
    </section>
  );
}
