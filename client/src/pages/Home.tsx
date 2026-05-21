import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Phone } from "lucide-react";

const BOOKING_URL = "https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg";

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 bg-background">
        <div className="container relative z-10 max-w-3xl text-center mx-auto space-y-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold leading-tight text-foreground tracking-tight">
            We Run Your Ads. <br />
            You Get the Leads.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Done-for-you ad management and lead generation for service businesses. We build the campaigns, optimize daily, and deliver qualified leads straight to you. $0 upfront — pay for results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-sans font-bold px-8 py-6 text-lg rounded-full shadow-md" asChild>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book Your Strategy Call <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
            <Button variant="outline" className="border-border text-foreground hover:bg-secondary font-sans px-8 py-6 text-lg rounded-full" asChild>
              <a href="tel:+17207341044">
                <Phone className="w-5 h-5 mr-2" /> Call Us Now
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-foreground" /> $0 Upfront</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-foreground" /> Pay Per Lead</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-foreground" /> Live in 7 Days</span>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section id="services" className="py-20 md:py-28 bg-secondary/50 border-y border-border">
        <div className="container max-w-4xl">
          <div className="text-center mb-14">
            <p className="text-sm font-sans font-medium text-muted-foreground tracking-widest uppercase mb-3">What You Get</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight">
              Full-Service Lead Generation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Ad Campaign Management", desc: "We build, launch, and manage high-performing ad campaigns on Google and Meta — optimized daily for your market." },
              { title: "Landing Pages & Funnels", desc: "Conversion-focused landing pages designed to turn clicks into leads. Tested and refined continuously." },
              { title: "Lead Qualification", desc: "Every lead is filtered and qualified before it reaches you. No junk leads, no wasted time." },
              { title: "Reporting & Optimization", desc: "Transparent performance reports and ongoing optimization so your cost per lead keeps dropping." },
            ].map((item, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6 space-y-2">
                <h3 className="text-lg font-serif font-bold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container max-w-3xl">
          <div className="text-center mb-14">
            <p className="text-sm font-sans font-medium text-muted-foreground tracking-widest uppercase mb-3">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight">
              Three Steps to More Leads
            </h2>
          </div>

          <div className="space-y-8">
            {[
              { step: "1", title: "Strategy Call", desc: "We learn your business, your ideal customer, and your goals. Takes 20 minutes." },
              { step: "2", title: "We Build & Launch", desc: "Ad campaigns, landing pages, tracking, and lead qualification — all set up and live within days." },
              { step: "3", title: "Leads Start Coming In", desc: "Qualified leads delivered directly to you. We optimize daily to improve volume and lower your cost per lead." },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 items-start">
                <div className="w-10 h-10 shrink-0 rounded-full bg-secondary border border-border flex items-center justify-center text-foreground font-serif font-bold text-lg">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-20 bg-secondary/50 border-y border-border">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              { stat: "$0", label: "Upfront cost to get started" },
              { stat: "7 Days", label: "From call to live campaigns" },
              { stat: "Daily", label: "Campaign optimization" },
            ].map((item, i) => (
              <div key={i}>
                <div className="text-4xl md:text-5xl font-serif font-bold text-foreground">{item.stat}</div>
                <p className="text-muted-foreground text-sm mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 md:py-28 bg-background">
        <div className="container max-w-2xl text-center">
          <p className="text-sm font-sans font-medium text-muted-foreground tracking-widest uppercase mb-3">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight mb-4">
            $0 Upfront. Pay for Results.
          </h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto">
            No setup fees. No monthly retainers. We invest in building your campaigns and you pay per qualified lead delivered.
          </p>

          <div className="bg-card border border-border rounded-lg p-8 text-left space-y-4 mb-8">
            <h3 className="font-sans font-bold text-foreground text-sm uppercase tracking-wide">Everything included:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Google & Meta Ad Campaigns",
                "Custom Landing Pages",
                "Lead Qualification & Filtering",
                "CRM Integration",
                "Daily Campaign Optimization",
                "A/B Testing & Creative",
                "Monthly Performance Reports",
                "Dedicated Account Manager",
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-foreground shrink-0" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-sans font-bold px-10 py-6 text-lg rounded-full shadow-md" asChild>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Get Started <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-24 bg-secondary/30 border-t border-border">
        <div className="container max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground tracking-tight text-center mb-10">Common Questions</h2>
          <div className="space-y-3">
            {[
              { q: "What does 'pay per lead' mean?", a: "You pay a flat fee for each qualified lead we deliver. No monthly retainers, no setup cost, no ad spend markups. If we don't deliver leads, you don't pay." },
              { q: "What platforms do you run ads on?", a: "Primarily Google Ads and Meta (Facebook/Instagram). We choose the mix based on your industry and where your ideal customers are." },
              { q: "How fast can I be live?", a: "Most partners have campaigns running within 5-7 business days. We handle everything: creative, targeting, landing pages, and tracking." },
              { q: "What industries do you work with?", a: "Service businesses that need a steady flow of leads: med spas, dental, HVAC, real estate, law firms, home services, and more." },
              { q: "Do I need to provide ad spend?", a: "Yes, ad spend is separate and goes directly to the ad platforms. We'll recommend a budget during the strategy call based on your market and goals." },
            ].map((faq, i) => (
              <details key={i} className="group border border-border rounded-lg bg-card overflow-hidden">
                <summary className="p-5 cursor-pointer font-sans font-medium text-foreground flex justify-between items-center list-none text-sm">
                  {faq.q}
                  <span className="text-muted-foreground group-open:rotate-45 transition-transform ml-4 shrink-0 text-lg">+</span>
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
      <section className="py-20 md:py-28 bg-background">
        <div className="container max-w-2xl text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight">
            Ready for More Leads?
          </h2>
          <p className="text-muted-foreground">
            Book a 20-minute strategy call. We'll map out a campaign plan for your business — no commitment.
          </p>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-sans font-bold px-10 py-6 text-lg rounded-full shadow-md" asChild>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book Your Strategy Call <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
