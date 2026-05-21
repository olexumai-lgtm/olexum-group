import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Services", path: "/#services" },
    { name: "Pricing", path: "/#pricing" },
    { name: "Contact", path: "mailto:olexumai@gmail.com" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-x-hidden">
      {/* Navigation */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          scrolled ? "bg-background/95 backdrop-blur-md border-border py-4 shadow-sm" : "bg-transparent border-transparent py-6"
        )}
      >
        <div className="container flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 group cursor-pointer pl-4 md:-ml-4">
              <img
                src="/OLEXUMLOGO.png"
                alt="Olexum Logo"
                className="h-16 md:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <Button
              className="bg-primary text-white hover:bg-primary/90 rounded-full px-6 font-sans font-medium"
              asChild
            >
              <a href="https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg" target="_blank" rel="noopener noreferrer">
                Book Demo
              </a>
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl pt-24 px-6 md:hidden flex flex-col gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.path}
              className="text-2xl font-serif font-bold text-foreground border-b border-border pb-4 flex justify-between items-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
              <ChevronRight className="text-primary" />
            </a>
          ))}
          <Button className="w-full mt-4 bg-primary text-white font-medium rounded-full py-6 text-lg" asChild>
            <a href="https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg" target="_blank" rel="noopener noreferrer">
              Book a Demo
            </a>
          </Button>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow z-10">
        {children}
      </main>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/90 backdrop-blur-md border-t border-border md:hidden z-50">
        <Button className="w-full bg-primary text-white hover:bg-primary/90 font-sans font-bold py-6 rounded-full shadow-md" asChild>
          <a href="https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg" target="_blank" rel="noopener noreferrer">
            Book Strategy Call
          </a>
        </Button>
      </div>

      <footer className="border-t border-border bg-secondary/50 z-10 relative mt-20 pb-24 md:pb-0">
        <div className="container py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6 -ml-2">
                <img src="/OLEXUMLOGO.png" alt="Olexum Logo" className="h-8 w-auto object-contain opacity-80" />
              </div>
              <p className="text-muted-foreground max-w-md mb-8 leading-relaxed">
                Done-for-you AI systems that generate leads, book appointments, and recover revenue — so you can focus on delivering results.
              </p>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/profile.php?id=61586687207593" target="_blank" rel="noreferrer" className="w-10 h-10 border border-border rounded-full flex items-center justify-center hover:bg-primary/10 hover:border-primary/40 transition-colors text-muted-foreground hover:text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-sans font-bold text-foreground mb-6 tracking-tight text-sm uppercase">Services</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">AI Lead Generation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Voice AI Booking</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Automated Follow-up</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Review Automation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-sans font-bold text-foreground mb-6 tracking-tight text-sm uppercase">Contact</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>407-954-0281</span>
                </li>

                <li className="flex items-center gap-3">
                  <span className="w-4 h-4 flex items-center justify-center text-primary">@</span>
                  <span>olexumai@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Olexum Group LLC. All rights reserved.</p>
            <div className="flex gap-8">
              <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-xs text-muted-foreground/60 text-center md:text-left">
            <p className="mb-2">
              By booking with Olexum, you consent to receive appointment-related SMS messages. Msg & data rates may apply. Reply STOP to opt out.
              <Link href="/terms-of-service#sms-communications" className="ml-2 underline hover:text-muted-foreground transition-colors">SMS Policy</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
