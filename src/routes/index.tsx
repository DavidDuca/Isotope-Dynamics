import { createFileRoute } from "@tanstack/react-router";
import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import MissionVision from "@/components/MissionVision";
import ProductHighlight from "@/components/ProductHighlight";
import Opportunities from "@/components/Opportunities";
import LoadingScreen from "@/components/LoadingScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Isotope Dynamics — Digital Brain for Next-Gen Nuclear" },
      {
        name: "description",
        content:
          "Mission and vision of Isotope Dynamics — the information system powering safe, carbon-free, baseload nuclear energy.",
      },
      { property: "og:title", content: "Isotope Dynamics — Green IT for Nuclear" },
      {
        property: "og:description",
        content: "The information system powering safe, carbon-free, baseload nuclear energy.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteShell>
      <LoadingScreen />
      <Hero />
      <MissionVision />
      <ProductHighlight />
      <Opportunities />
    </SiteShell>
  );
}
