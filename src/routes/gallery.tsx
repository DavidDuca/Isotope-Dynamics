import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import SiteShell from "@/components/SiteShell";
import { NucleusMockups, type MockupKey } from "@/components/gallery/NucleusMockups";

type Shot = {
  key: MockupKey;
  title: string;
  caption: string;
  tag: string;
  span?: "wide" | "full";
};

const shots: Shot[] = [
  {
    key: "hero",
    title: "Nucleus Core™ — Platform Overview",
    caption: "The full operating system for civil nuclear: telemetry, AI, compliance and operator UIs in one platform.",
    tag: "Brand · Hero",
    span: "full",
  },
  {
    key: "dashboard",
    title: "Operator Control Dashboard",
    caption: "The main operator surface — KPIs, neutron flux telemetry, and a live subsystem map for a single reactor.",
    tag: "UI · 16:10",
    span: "wide",
  },
  {
    key: "atom",
    title: "3D Atomic Visualization",
    caption: "Hero scene rendering U-235 fission geometry, used across the marketing site and the in-app isotope inspector.",
    tag: "3D · WebGL",
  },
  {
    key: "fleet",
    title: "Fleet Telemetry Mesh",
    caption: "Global view aggregating SCADA streams from every reactor on the network at 14ms p50 latency.",
    tag: "Ops · Desktop",
    span: "wide",
  },
  {
    key: "edge",
    title: "Edge Gateway Rack",
    caption: "The hardened on-prem hardware shipped to customer sites — 64-core ARM, ECC memory, Class 1E rated.",
    tag: "Hardware · Render",
  },
  {
    key: "ledger",
    title: "Verified Material Ledger",
    caption: "Cryptographic chain-of-custody for enriched uranium, regulator-ready and IAEA-compatible.",
    tag: "Compliance",
  },
  {
    key: "lake",
    title: "Time-Series Data Lake",
    caption: "Architecture diagram of the 14PB store powering predictive AI, with 30-year retention.",
    tag: "Architecture",
    span: "wide",
  },
  {
    key: "alerts",
    title: "Live Alerts Console",
    caption: "Real-time event stream consumed by the night-shift control room — colour-coded by severity.",
    tag: "UI · Realtime",
  },
  {
    key: "maintenance",
    title: "Predictive Maintenance",
    caption: "AI surfaces a 30-day failure probability on rotating equipment before the threshold is crossed.",
    tag: "AI · Prototype",
  },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Isotope Dynamics" },
      { name: "description", content: "Visual showcase of Nucleus Core™ mockups, prototypes, and product renders." },
      { property: "og:title", content: "Gallery — Isotope Dynamics" },
      { property: "og:description", content: "Visual showcase of Nucleus Core™ mockups, prototypes, and product renders." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <SiteShell>
      <section className="relative pt-32 pb-12">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-4xl px-4 text-center md:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">// Gallery</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
            A look inside <span className="text-primary text-glow">Nucleus Core™.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Mockups, prototypes, hardware renders, and architecture concepts from the platform and the team behind it.
          </p>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shots.map((s, i) => {
              const Mockup = NucleusMockups[s.key];
              const colSpan =
                s.span === "full" ? "sm:col-span-2 lg:col-span-3" :
                s.span === "wide" ? "sm:col-span-2" :
                "";
              // Aspect ratios chosen so internal mockup chrome never overlaps
              const aspect =
                s.span === "full" ? "aspect-[16/9] sm:aspect-[21/9]" :
                s.span === "wide" ? "aspect-[16/10]" :
                "aspect-[4/3]";
              return (
                <motion.figure
                  key={s.key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur transition-all hover:border-primary/60 hover:shadow-[0_0_50px_-12px_var(--uranium)] ${colSpan}`}
                >
                  <div className={`relative w-full overflow-hidden border-b border-border/60 ${aspect}`}>
                    <Mockup />
                  </div>
                  <figcaption className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-semibold md:text-base">{s.title}</h3>
                      <span className="shrink-0 rounded-full border border-primary/40 bg-background/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-primary">
                        {s.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground md:text-sm">{s.caption}</p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
