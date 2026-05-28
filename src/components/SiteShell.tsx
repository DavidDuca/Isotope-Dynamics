import { ReactNode } from "react";
import { ContactProvider } from "./ContactModal";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ContactProvider>
      <div className="relative min-h-screen text-foreground">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </ContactProvider>
  );
}
