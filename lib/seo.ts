import type { Metadata } from "next";

export const siteUrl = new URL("https://organizirun.skovacic.dev");
export const siteName = "organiziRUN";
export const publicPaths = ["/", "/create", "/privacy", "/cookies"] as const;
export const shareImage = {
  url: new URL("/opengraph-image", siteUrl).href,
  alt: "organiziRUN – Organiziraj trčanje s ekipom. Tempo koji radi za sve.",
  width: 1200,
  height: 630,
  type: "image/png",
};

type PageInfo = {
  path: (typeof publicPaths)[number] | null;
  title: string;
  description: string;
};

export function pageMetadata({ path, title, description }: PageInfo): Metadata {
  const shareTitle = `${title} | ${siteName}`;

  return {
    title: path === "/" ? { absolute: shareTitle } : title,
    description,
    ...(path ? { alternates: { canonical: path } } : { robots: { index: false } }),
    openGraph: {
      type: "website",
      locale: "hr_HR",
      siteName,
      title: shareTitle,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [shareImage] },
  };
}
