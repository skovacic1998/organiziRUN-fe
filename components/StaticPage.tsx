import Link from "next/link";
export function StaticPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="static-page">
      <Link className="back" href="/">
        ← organiziRUN
      </Link>
      <h1>{title}</h1>
      {children}
    </section>
  );
}
