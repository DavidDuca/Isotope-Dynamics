import { createContext, useContext, useState, ReactNode } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle, ShieldCheck, Atom } from "lucide-react";

type Ctx = { open: () => void };
const ContactCtx = createContext<Ctx>({ open: () => {} });
export const useContactModal = () => useContext(ContactCtx);

export function ContactProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleOpen = () => {
    setSubmitted(false);
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ContactCtx.Provider value={{ open: handleOpen }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[560px] border-glow bg-card/95 backdrop-blur">
          {!submitted ? (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-xl">
                  <Atom className="h-5 w-5 text-primary" />
                  Enterprise Engagement Request
                </DialogTitle>
                <DialogDescription className="font-mono text-xs uppercase tracking-wider">
                  Secure channel · End-to-end inquiry intake
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="grid gap-4 py-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Jane Doe" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Corporate Email</Label>
                  <Input id="email" type="email" placeholder="jane@reactor.gov" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="org">Organization / Company</Label>
                  <Input id="org" placeholder="National Energy Authority" required />
                </div>
                <div className="grid gap-2">
                  <Label>Reactor Type / Area of Interest</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select an area" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="smr">Small Modular Reactor (SMR)</SelectItem>
                      <SelectItem value="pwr">Pressurized Water Reactor</SelectItem>
                      <SelectItem value="bwr">Boiling Water Reactor</SelectItem>
                      <SelectItem value="msr">Molten Salt Reactor</SelectItem>
                      <SelectItem value="fusion">Fusion R&D</SelectItem>
                      <SelectItem value="other">Other Advanced Systems</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="req">Technical Requirements</Label>
                  <Textarea id="req" rows={4} placeholder="Describe your operational scope, scale and integration needs…" />
                </div>
                <Button type="submit" size="lg" className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90">
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Submit Request
                </Button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
              <div className="rounded-full border-glow p-4">
                <AlertTriangle className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-glow">System Under Maintenance</h3>
              <p className="max-w-sm text-sm text-muted-foreground">
                Our enterprise intake portal is currently undergoing scheduled hardening. Please check back later.
              </p>
              <p className="font-mono text-xs uppercase tracking-widest text-primary/80">
                STATUS · 503 · SECURE_DOWNTIME
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </ContactCtx.Provider>
  );
}
