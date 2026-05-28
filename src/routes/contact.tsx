import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import SiteShell from "@/components/SiteShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Isotope Dynamics" },
      { name: "description", content: "Get in touch with Isotope Dynamics. Inquiry form, email, phone, and office address." },
      { property: "og:title", content: "Contact — Isotope Dynamics" },
      { property: "og:description", content: "Get in touch with Isotope Dynamics. Inquiry form, email, phone, and office address." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();
    if (!name || !email || !message) {
      setError("Please fill in your name, email and a message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (name.length > 100 || email.length > 255 || subject.length > 200 || message.length > 2000) {
      setError("One of the fields is too long.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <SiteShell>
      <section className="relative pt-32 pb-12">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-4xl px-4 text-center md:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">// Contact Us</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
            Open a <span className="text-primary text-glow">secure channel.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Whether you're an operator evaluating Nucleus Core™, a regulator, or a future teammate — drop us a
            line. We typically respond within one business day.
          </p>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-8 lg:grid-cols-[2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-card/40 p-8 backdrop-blur"
          >
            <h2 className="text-2xl font-semibold">Send us an inquiry</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              All fields marked with <span className="text-primary">*</span> are required.
            </p>

            {submitted ? (
              <div className="mt-8 flex flex-col items-center justify-center gap-4 rounded-xl border border-primary/40 bg-primary/5 p-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-primary uranium-glow" />
                <h3 className="text-xl font-semibold text-glow">Message received</h3>
                <p className="max-w-md text-sm text-muted-foreground">
                  Thanks, <span className="text-foreground">{form.name || "friend"}</span>. Our team will reply to{" "}
                  <span className="text-foreground">{form.email}</span> shortly.
                </p>
                <p className="font-mono text-xs uppercase tracking-widest text-primary/80">
                  STATUS · 200 · OK
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full name <span className="text-primary">*</span></Label>
                    <Input id="name" value={form.name} onChange={update("name")} placeholder="Jane Doe" maxLength={100} required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email <span className="text-primary">*</span></Label>
                    <Input id="email" type="email" value={form.email} onChange={update("email")} placeholder="jane@reactor.gov" maxLength={255} required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" value={form.subject} onChange={update("subject")} placeholder="Demo request, partnership, press…" maxLength={200} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Message <span className="text-primary">*</span></Label>
                  <Textarea id="message" rows={6} value={form.message} onChange={update("message")} placeholder="Tell us a bit about your project or question." maxLength={2000} required />
                </div>
                {error && (
                  <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {error}
                  </p>
                )}
                <Button type="submit" size="lg" className="justify-self-start bg-primary text-primary-foreground hover:bg-primary/90 uranium-glow">
                  <Send className="mr-2 h-4 w-4" /> Send Message
                </Button>
              </form>
            )}
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-border bg-card/40 p-6 backdrop-blur">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">// Business Details</p>
              <h3 className="mt-2 text-lg font-semibold">Get in touch directly</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a href="mailto:contact@isotopedynamics.io" className="text-muted-foreground hover:text-primary">
                      contact@isotopedynamics.io
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <a href="tel:+15550109092" className="text-muted-foreground hover:text-primary">
                      +1 (555) 010-9092
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">Head Office</p>
                    <p className="text-muted-foreground">
                      Route de Meyrin 385<br />
                      1217 Meyrin, Geneva<br />
                      Switzerland
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6 backdrop-blur">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <p className="font-mono text-xs uppercase tracking-widest text-primary">// Secure Channel</p>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                All inquiries are validated on the client and never store sensitive operational details. For
                classified discussions, request a PGP-encrypted channel in your message.
              </p>
            </div>
          </motion.aside>
        </div>
      </section>
    </SiteShell>
  );
}
