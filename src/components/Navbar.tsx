import { useEffect, useState } from "react";
import { Atom, Menu, X } from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useContactModal } from "./ContactModal";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products & Services" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/presentation", label: "Presentation" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { open } = useContactModal();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "border-b border-border/60 bg-background/80 backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 group">
          <Atom className="h-6 w-6 text-primary transition-transform group-hover:rotate-45" />
          <span className="font-semibold tracking-tight">
            Isotope <span className="text-primary text-glow">Dynamics</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const isActive = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative px-3 py-2 text-sm transition-colors ${
                  isActive ? "text-primary text-glow" : "text-muted-foreground hover:text-primary"
                }`}
              >
                {l.label}
                <span
                  className={`pointer-events-none absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-primary uranium-glow transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>
        <div className="hidden md:block">
          <Button onClick={open} className="bg-primary text-primary-foreground hover:bg-primary/90 uranium-glow">
            Request a Demo
          </Button>
        </div>
        <button
          className="md:hidden text-foreground"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      {menu && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {links.map((l) => {
              const isActive = pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMenu(false)}
                  className={`rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive ? "bg-primary/10 text-primary" : "hover:bg-accent"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <Button
              onClick={() => {
                setMenu(false);
                open();
              }}
              className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Request a Demo
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
