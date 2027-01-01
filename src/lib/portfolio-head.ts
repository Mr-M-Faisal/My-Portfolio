export const siteUrl = "https://main.d2k5cz6lsvlz9o.amplifyapp.com/";
const image = siteUrl + "og-image.png";
const alt = "Muhammad Faisal, full-stack cloud developer";

export function portfolioHead(path: string, title: string, description: string) {
  const url = new URL(path, siteUrl).href;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: alt },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: alt },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
