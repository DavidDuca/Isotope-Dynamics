import { Briefcase, MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContactModal } from "./ContactModal";

const roles = [
  { title: "Senior Systems Architect", location: "Remote · Global", type: "Full-time", desc: "Design the distributed control plane powering Nucleus Core™ across reactor fleets." },
  { title: "Nuclear Data Scientist", location: "Hybrid · Geneva", type: "Full-time", desc: "Build physics-informed ML models for fuel optimization and anomaly detection." },
  { title: "Reactor I&C Engineer", location: "On-site · USA", type: "Full-time", desc: "Lead instrumentation, control and passive-safety integration for SMR partners." },
];

export default function Opportunities() {
  const { open } = useContactModal();
  return (
    <section id="opportunities" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">// Opportunities</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Build the future of green nuclear tech.</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              We hire engineers, physicists and operators who are obsessed with safety, security and clean energy at scale.
            </p>
          </div>
          <Button onClick={open} variant="outline" className="border-primary/40 hover:bg-primary/10 hover:text-primary">
            Submit General Application
          </Button>
        </div>

        <div className="mt-10 divide-y divide-border rounded-xl border border-border bg-card/40">
          {roles.map((r) => (
            <div key={r.title} className="group flex flex-wrap items-center justify-between gap-4 p-6 transition-colors hover:bg-primary/5">
              <div>
                <h3 className="text-lg font-medium">{r.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{r.type}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{r.location}</span>
                </div>
              </div>
              <Button onClick={open} variant="ghost" className="text-primary hover:bg-primary/10 hover:text-primary">
                Apply <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
