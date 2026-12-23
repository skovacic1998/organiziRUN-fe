import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  path: null,
  title: "Pozivnica za trčanje",
  description: "Otvori pozivnicu, provjeri dogovoreni termin i pridruži se ekipi na trčanju.",
});

export default function InviteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
