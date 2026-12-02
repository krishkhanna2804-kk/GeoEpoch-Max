import { createFileRoute } from "@tanstack/react-router";
import { TelemetryRibbon } from "@/components/dashboard/telemetry-ribbon";
import { OrbitalAtlas } from "@/components/dashboard/orbital-atlas";
import { ContinentMatrix } from "@/components/dashboard/continent-matrix";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "GeoEpoch Max — Real Earth Atlas & Country Directory" },
      {
        name: "description",
        content:
          "Spin a photorealistic 3D Earth with population, tectonic, and archaeological overlays, then explore all 245 countries and flags.",
      },
      { property: "og:title", content: "GeoEpoch Max — Real Earth Atlas & Country Directory" },
      {
        property: "og:description",
        content: "Spin a photorealistic 3D Earth and explore every country and flag in the complete world atlas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <TelemetryRibbon />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-4 md:p-8">
        <header>
          <p className="font-mono text-xs tracking-widest text-signal">ATL // WORLD ATLAS</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-balance text-foreground md:text-3xl">
            Planetary Atlas
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground">
            Drag the photorealistic Earth to explore continents, tectonic plates, and ancient landmarks — then open any
            of the 245 countries and territories below with its official flag.
          </p>
        </header>
        <OrbitalAtlas />
        <ContinentMatrix />
      </div>
    </>
  );
}
