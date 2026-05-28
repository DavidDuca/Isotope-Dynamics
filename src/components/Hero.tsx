import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity } from "lucide-react";
import { useContactModal } from "./ContactModal";

const AtomScene = lazy(() => import("./AtomScene"));

export default function Hero() {
  const { open } = useContactModal();
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-16">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-y-0 right-0 w-full md:w-1/2">
        <Suspense fallback={null}>
          <AtomScene />
        </Suspense>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent md:via-background/60" />

      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center px-4 md:grid-cols-2 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 py-16"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
            <Activity className="h-3 w-3" />
            Operational · Q2 2026 Cycle
          </div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Physics defines the power.
            <span className="block text-primary text-glow">Isotope Dynamics defines the control.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            The digital brain for next-generation nuclear energy. High-fidelity digital twins and predictive AI for SMRs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onClick={open} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Avail Service <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary/40 hover:bg-primary/10 hover:text-primary">
              <a href="#product">Explore Nucleus Core™</a>
            </Button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 font-mono">
            {[
              { k: "99.998%", v: "Uptime SLA" },
              { k: "<2ms", v: "Telemetry Latency" },
              { k: "ISO 27001", v: "Certified" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="text-xl font-semibold text-primary">{s.k}</dt>
                <dd className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
