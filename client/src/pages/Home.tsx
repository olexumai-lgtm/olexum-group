import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const BOOKING_URL = "https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg";

const testimonials = [
  { quote: "34 leads in two weeks. We booked 9 consultations from those. This replaced everything we were doing before.", name: "Enchanted Med Spa", location: "FL" },
  { quote: "We used to just post on Instagram and hope for the best. Now we're getting 15-20 solid leads a week without thinking about it.", name: "Cathedral Coffee", location: "GA" },
  { quote: "First week live, our phone was ringing more than it had in months. Real people, ready to schedule.", name: "Hunter's Creek Animal Hospital", location: "FL" },
  { quote: "They took over our ads and within a month our cost per lead dropped by half. We're closing more jobs than we can staff.", name: "Pemati Plumbing", location: "NY" },
  { quote: "Went from spending $2,500/mo on another agency with nothing to show for it to actually seeing a return. Night and day.", name: "Boris Mechanical", location: "NY" },
  { quote: "We didn't think Facebook ads would work for a bar. Turns out we just needed someone who knew what they were doing. Event bookings are up 40%.", name: "Daphne Bar & Grill", location: "OR" },
  { quote: "The leads are legit. Not tire-kickers — people who actually show up to their appointments.", name: "Hashimoto Chiropractic", location: "CA" },
  { quote: "We went from relying on word of mouth to having a real pipeline. Wish we started six months earlier.", name: "Flamingo Outdoor Systems", location: "FL" },
  { quote: "First month we saw more new customer traffic than the entire previous quarter. The campaigns basically pay for themselves.", name: "Ivy Hill Boutique", location: "MO" },
];

function TestimonialCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) el.addEventListener("scroll", checkScroll, { passive: true });
    return () => el?.removeEventListener("scroll", checkScroll);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 -mx-4 px-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
      >
        <style>{`[data-carousel]::-webkit-scrollbar { display: none; }`}</style>
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="snap-start shrink-0 w-[300px] md:w-[340px] bg-card border border-border rounded-lg p-6 flex flex-col justify-between"
          >
            <p className="text-foreground text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
            <div>
              <p className="text-foreground font-sans font-semibold text-sm">{t.name}</p>
              <p className="text-muted-foreground text-xs">{t.location}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Nav arrows */}
      <div className="flex justify-center gap-3 mt-4">
        <button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-card transition-colors disabled:opacity-30 disabled:cursor-default"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-card transition-colors disabled:opacity-30 disabled:cursor-default"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-40 pb-20 md:pt-48 md:pb-28">
        <div className="container relative z-10 max-w-3xl text-center mx-auto space-y-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold leading-tight text-foreground tracking-tight">
            We Run Your Ads. <br />
            You Get the Leads.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Done-for-you Facebook and Instagram campaigns that put qualified leads in front of your business every single day. We handle everything — you just close.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/85 font-sans font-semibold px-8 py-6 text-lg rounded-full" asChild>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a Strategy Call <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
            <Button variant="outline" className="border-border text-foreground hover:bg-card font-sans px-8 py-6 text-lg rounded-full" asChild>
              <a href="tel:+17207341044">
                <Phone className="w-5 h-5 mr-2" /> Call Us
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> No Long-Term Contracts</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> Results in Days</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> Custom-Built for You</span>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-14 md:py-16 bg-card border-y border-border">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { stat: "127+", label: "Leads generated last month" },
              { stat: "$12", label: "Avg cost per qualified lead" },
              { stat: "4.2x", label: "Avg return on ad spend" },
            ].map((item, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-serif font-bold text-foreground">{item.stat}</div>
                <p className="text-muted-foreground text-xs md:text-sm mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section id="services" className="py-20 md:py-28">
        <div className="container max-w-4xl">
          <div className="text-center mb-14">
            <p className="text-xs font-sans font-medium text-muted-foreground tracking-widest uppercase mb-3">What You Get</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight">
              Full-Service Lead Generation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { title: "Facebook & Instagram Campaigns", desc: "We build, launch, and manage ad campaigns optimized daily for your market and audience." },
              { title: "Landing Pages & Funnels", desc: "Conversion-focused pages that turn clicks into leads. Tested and improved continuously." },
              { title: "Lead Qualification", desc: "Every lead is filtered before it reaches you. No junk — just people ready to take the next step." },
              { title: "Reporting & Optimization", desc: "Clear performance data and ongoing adjustments to lower your cost per lead week over week." },
            ].map((item, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6 space-y-2">
                <h3 className="text-base font-serif font-bold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-16 md:py-24 bg-secondary/40 border-y border-border">
        <div className="container max-w-5xl">
          <div className="text-center mb-10">
            <p className="text-xs font-sans font-medium text-muted-foreground tracking-widest uppercase mb-3">What Our Partners Say</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight">
              Real Results. Real Businesses.
            </h2>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28">
        <div className="container max-w-3xl">
          <div className="text-center mb-14">
            <p className="text-xs font-sans font-medium text-muted-foreground tracking-widest uppercase mb-3">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight">
              Three Steps to More Leads
            </h2>
          </div>

          <div className="space-y-8">
            {[
              { step: "1", title: "Strategy Call", desc: "We learn your business, your ideal customer, and what a good lead looks like for you. Takes 20 minutes." },
              { step: "2", title: "We Build Everything", desc: "Campaigns, creative, landing pages, tracking — all custom-built and live within days." },
              { step: "3", title: "Leads Come In", desc: "Qualified leads delivered directly to you. We optimize daily so results keep improving." },
            ].map((item) => (
              <div key={item.step} className="flex gap-5 items-start">
                <div className="w-10 h-10 shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold text-sm">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-base font-serif font-bold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 md:py-28 bg-card border-y border-border">
        <div className="container max-w-2xl text-center">
          <p className="text-xs font-sans font-medium text-muted-foreground tracking-widest uppercase mb-3">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight mb-4">
            Built Around Your Business
          </h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto text-sm">
            Every plan is custom. We'll build a pricing structure on the strategy call that makes sense for your business model, your margins, and your goals. No cookie-cutter packages.
          </p>

          <div className="bg-background border border-border rounded-lg p-8 text-left space-y-5 mb-8">
            <h3 className="font-sans font-semibold text-foreground text-xs uppercase tracking-widest">Every partnership includes:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Facebook & Instagram Campaigns",
                "Custom Landing Pages",
                "Lead Qualification & Filtering",
                "CRM Integration",
                "Daily Campaign Optimization",
                "A/B Testing & Creative",
                "Performance Reports",
                "Dedicated Account Manager",
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-accent shrink-0" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <Button className="bg-primary text-primary-foreground hover:bg-primary/85 font-sans font-semibold px-10 py-6 text-lg rounded-full" asChild>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Get Your Custom Plan <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </section>

      {/* Also Available */}
      <section className="py-16 md:py-20">
        <div className="container max-w-3xl text-center">
          <p className="text-xs font-sans font-medium text-muted-foreground tracking-widest uppercase mb-3">Also Available</p>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground tracking-tight mb-8">
            Beyond Lead Gen
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: "AI Voice Agent", desc: "24/7 call answering and live appointment booking." },
              { title: "Automated Follow-Up", desc: "No-show recovery, reminders, and review requests." },
              { title: "CRM & Integrations", desc: "Full pipeline setup with your existing tools." },
            ].map((item, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-5 text-left">
                <h3 className="text-sm font-serif font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground text-sm mt-6">Ask about these during your strategy call.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-24 bg-card border-t border-border">
        <div className="container max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground tracking-tight text-center mb-10">Common Questions</h2>
          <div className="space-y-3">
            {[
              { q: "How is pricing structured?", a: "It depends on your business. We'll put together a plan that fits during the strategy call — could be per lead, monthly, or a hybrid. No one-size-fits-all." },
              { q: "What platforms do you run ads on?", a: "Facebook and Instagram. We build campaigns specifically for your audience on Meta's ad platform." },
              { q: "How fast can I be live?", a: "Most partners have campaigns running within 5-7 business days." },
              { q: "What industries do you work with?", a: "Any service business that needs more leads: med spas, dental, HVAC, real estate, law firms, home services, restaurants, retail, and more." },
              { q: "Do I need to provide ad spend?", a: "Yes, ad spend is separate and paid directly to Meta. We'll recommend a budget based on your market during the call." },
            ].map((faq, i) => (
              <details key={i} className="group border border-border rounded-lg bg-background overflow-hidden">
                <summary className="p-5 cursor-pointer font-sans font-medium text-foreground flex justify-between items-center list-none text-sm">
                  {faq.q}
                  <span className="text-muted-foreground group-open:rotate-45 transition-transform ml-4 shrink-0 text-lg leading-none">+</span>
                </summary>
                <p className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28">
        <div className="container max-w-2xl text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight">
            Ready for More Leads?
          </h2>
          <p className="text-muted-foreground text-sm">
            20-minute call. We'll map out a plan for your business — no commitment, no pressure.
          </p>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/85 font-sans font-semibold px-10 py-6 text-lg rounded-full" asChild>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book Your Strategy Call <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
