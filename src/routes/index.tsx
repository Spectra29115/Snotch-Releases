import { createFileRoute } from "@tanstack/react-router";
import { SnotchSite } from "@/components/snotch-site/SnotchSite";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Snotch — A Better Windows 11 Desktop Experience" },
      { name: "description", content: siteConfig.description },
      { property: "og:title", content: "Snotch — A Better Windows 11 Desktop Experience" },
      { property: "og:description", content: siteConfig.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <SnotchSite />;
}
