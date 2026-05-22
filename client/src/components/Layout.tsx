import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronRight, Phone } from "lucide-react";
import { useState, useEffect } from "react";

const BOOKING_URL = "https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg";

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
    { name: "Partners", path: "/#partners" },
    { name: "Pricing", path: "/#pricing" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-x-hidden">
      {/* Navigation */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          scrolled ? "bg-background/95 backdrop-blur-md border-border py-3 shadow-sm" : "bg-transparent border-transparent py-5"
        )}
      >
        <div className="container flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 group cursor-pointer">
              <img
                src="/OLEXUMLOGO.png"
                alt="Olexum Logo"
                className="h-20 md:h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                className="text-sm font-sans font-medium text-muted-foreground hover:text-primary transition-colors tracking-wide"
              >
                {item.name}
              </a>
            ))}
            <Button
              className="bg-primary text-white hover:bg-primary/90 rounded-full px-6 font-sans font-medium"
              asChild
            >
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a Call
              </a>
            </Button>
          </nav>

          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background pt-24 px-6 md:hidden flex flex-col gap-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.path}
              className="text-xl font-serif font-bold text-foreground border-b border-border pb-4 flex justify-between items-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
              <ChevronRight className="text-primary w-5 h-5" />
            </a>
          ))}
          <Button className="w-full mt-2 bg-primary text-white font-medium rounded-full py-6 text-lg" asChild>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book a Call
            </a>
          </Button>
        </div>
      )}

      <main className="flex-grow">
        {children}
      </main>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-3 bg-background/90 backdrop-blur-md border-t border-border md:hidden z-50">
        <Button className="w-full bg-primary text-white hover:bg-primary/90 font-sans font-bold py-5 rounded-full shadow-md" asChild>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            Book Strategy Call
          </a>
        </Button>
      </div>

      <footer className="border-t border-border bg-secondary/40 pb-24 md:pb-0">
        <div className="container py-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="space-y-3">
              <img src="/OLEXUMLOGO.png" alt="Olexum Logo" className="h-8 w-auto object-contain opacity-80" />
              <p className="text-muted-foreground text-sm max-w-xs">
                Done-for-you ad management and lead generation for service businesses.
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <a href="tel:4079540281" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <Phone className="w-3.5 h-3.5" /> 407-954-0281
                </a>
                <span>|</span>
                <a href="mailto:olexumai@gmail.com" className="hover:text-primary transition-colors">olexumai@gmail.com</a>
              </div>
            </div>

            <div className="flex gap-8 text-sm text-muted-foreground">
              <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy</Link>
              <Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms</Link>
              <a href="https://www.facebook.com/profile.php?id=61586687207593" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Facebook</a>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-6 text-xs text-muted-foreground/60">
            <p>&copy; {new Date().getFullYear()} Olexum Group LLC. All rights reserved.</p>
            <p className="mt-2">
              By booking with Olexum, you consent to receive appointment-related SMS messages. Msg & data rates may apply. Reply STOP to opt out.
              <Link href="/terms-of-service#sms-communications" className="ml-1 underline hover:text-muted-foreground transition-colors">SMS Policy</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
