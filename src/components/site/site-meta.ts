import { COMPANY } from "@/components/site/site-data";

export function pageHead(page: string, description: string) {
  const title = `${page} | ${COMPANY.name} — Internet, TV & Streaming Help`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}