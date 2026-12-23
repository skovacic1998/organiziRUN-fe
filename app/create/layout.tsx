import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  path: "/create",
  title: "Stvori pozivnicu za trčanje",
  description:
    "Unesi termin, mjesto okupljanja, udaljenost i svoj lagani tempo. Pozivnicu zatim pošalji ekipi putem poveznice.",
});

export default function CreateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
