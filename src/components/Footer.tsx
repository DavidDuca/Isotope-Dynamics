import { Atom, Mail, MapPin, Phone, Linkedin, Twitter, Github } from "lucide-react";
import { Link } from "@tanstack/react-router";

const cols = [
  {
    title: "Product",
    links: [
      { label: "Nucleus Core™", to: "/products" },
      { label: "5 IS Components", to: "/products" },
      { label: "Gallery", to: "/gallery" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Our Team", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Home", to: "/" },
      { label: "Mission & Vision", to: "/" },
      { label: "Get in Touch", to: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-border/60 bg-background/80">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <Atom className="h-6 w-6 text-primary" />
              <span className="font-semibold tracking-tight">
                Isotope <span className="text-primary text-glow">Dynamics</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              The digital brain for next-generation nuclear energy. Building the information systems that power
              safe, carbon-free, baseload electricity.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /><span>Talisay · Neg. Occ. · Philippines</span></li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /><span>contact@isotopedynamics.io</span></li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /><span>+63 912 345 6789</span></li>
            </ul>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">{c.title}</p>
              <ul className="mt-4 space-y-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 md:flex-row">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} Isotope Dynamics · Secure · Carbon-Free · Verifiable
          </p>
          <div className="flex items-center gap-2">
            {[Linkedin, Twitter, Github].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="rounded-full border border-border p-2 text-muted-foreground transition-all hover:border-primary/60 hover:text-primary hover:uranium-glow"
                aria-label="social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
