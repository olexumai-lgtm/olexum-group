import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Phone } from "lucide-react";

const BOOKING_URL = "https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg";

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
            Done-for-you Facebook and Instagram ad campaigns that deliver qualified leads to service businesses. $0 upfront — pay for results.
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
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> $0 Upfront</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> Pay Per Lead</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> Live in 7 Days</span>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-14 md:py-16 bg-card border-y border-border">
        <div className="container max-w-5xl">
          <p className="text-xs font-sans font-medium text-muted-foreground tracking-widest uppercase mb-6 text-center">Recent Partner Results</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { stat: "127", label: "Leads in 30 days for a med spa" },
              { stat: "$14", label: "Avg cost per lead (dental)" },
              { stat: "3.8x", label: "Return on ad spend (HVAC)" },
              { stat: "41%", label: "Lead-to-appointment rate" },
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
              { title: "Facebook & Instagram Ad Campaigns", desc: "We build, launch, and manage campaigns across Meta — optimized daily for your market and budget." },
              { title: "Landing Pages & Funnels", desc: "Conversion-focused pages designed to turn ad clicks into real leads. Continuously tested and refined." },
              { title: "Lead Qualification", desc: "Every lead is filtered before it reaches you. No junk, no tire-kickers — just people ready to buy." },
              { title: "Reporting & Optimization", desc: "Clear performance reports and daily optimization to lower your cost per lead over time." },
            ].map((item, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6 space-y-2">
                <h3 className="text-base font-serif font-bold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial 1 */}
      <section className="py-14 md:py-20 bg-card border-y border-border">
        <div className="container max-w-2xl text-center">
          <blockquote className="text-lg md:text-xl text-foreground leading-relaxed italic">
            "We were boosting posts ourselves and getting maybe 5-6 inquiries a week. Olexum launched proper campaigns and within two weeks we had 34 qualified leads. Booked 9 consultations from those."
          </blockquote>
          <div className="mt-4 text-sm text-muted-foreground">
            — Med Spa Owner, Orlando FL
          </div>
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
              { step: "1", title: "Strategy Call", desc: "We learn your business, your ideal customer, and your goals. 20 minutes." },
              { step: "2", title: "We Build & Launch", desc: "Ad campaigns, landing pages, tracking, and lead qualification — set up and live within days." },
              { step: "3", title: "Leads Start Coming In", desc: "Qualified leads delivered to you. We optimize daily to increase volume and lower cost." },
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

      {/* More Results */}
      <section className="py-14 md:py-16 bg-card border-y border-border">
        <div className="container max-w-5xl">
          <p className="text-xs font-sans font-medium text-muted-foreground tracking-widest uppercase mb-6 text-center">More Results</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { stat: "68", label: "Leads in 3 weeks (roofing)" },
              { stat: "$11", label: "Cost per lead (chiropractor)" },
              { stat: "22", label: "Appointments booked in first month (law firm)" },
              { stat: "5.1x", label: "ROAS for a solar company" },
            ].map((item, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-serif font-bold text-foreground">{item.stat}</div>
                <p className="text-muted-foreground text-xs md:text-sm mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial 2 */}
      <section className="py-14 md:py-20">
        <div className="container max-w-2xl text-center">
          <blockquote className="text-lg md:text-xl text-foreground leading-relaxed italic">
            "I was paying another agency $2,500/mo and barely breaking even. Switched to Olexum's pay-per-lead model and got 47 leads in month one. Closed 11 jobs from that. No-brainer."
          </blockquote>
          <div className="mt-4 text-sm text-muted-foreground">
            — HVAC Contractor, Tampa FL
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 md:py-28 bg-card border-y border-border">
        <div className="container max-w-2xl text-center">
          <p className="text-xs font-sans font-medium text-muted-foreground tracking-widest uppercase mb-3">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight mb-4">
            $0 Upfront. Pay for Results.
          </h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto text-sm">
            No setup fees. No monthly retainers. We build your campaigns and you pay per qualified lead delivered. Ad spend is separate and paid directly to Meta.
          </p>

          <div className="bg-background border border-border rounded-lg p-8 text-left space-y-5 mb-8">
            <h3 className="font-sans font-semibold text-foreground text-xs uppercase tracking-widest">Everything included:</h3>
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
              Get Started <ArrowRight className="w-5 h-5 ml-2" />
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

      {/* Testimonial 3 */}
      <section className="py-14 md:py-20 bg-card border-y border-border">
        <div className="container max-w-2xl text-center">
          <blockquote className="text-lg md:text-xl text-foreground leading-relaxed italic">
            "First week live, we got 14 leads from Instagram. By the end of the month it was 52. Our front desk couldn't believe the phone was ringing that much."
          </blockquote>
          <div className="mt-4 text-sm text-muted-foreground">
            — Dental Office Manager, Jacksonville FL
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-24">
        <div className="container max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground tracking-tight text-center mb-10">Common Questions</h2>
          <div className="space-y-3">
            {[
              { q: "What does 'pay per lead' mean?", a: "You pay a flat fee for each qualified lead we deliver. No monthly fees, no setup cost. If we don't deliver, you don't pay." },
              { q: "What platforms do you run ads on?", a: "Facebook and Instagram. We build campaigns optimized for your industry and target audience on Meta's ad platform." },
              { q: "How fast can I be live?", a: "Most partners have live campaigns within 5-7 business days." },
              { q: "What industries do you work with?", a: "Service businesses that need leads: med spas, dental, HVAC, real estate, law firms, home services, solar, and more." },
              { q: "Do I need to provide ad spend?", a: "Yes, ad spend is separate and paid directly to Meta. We'll recommend a budget during the strategy call based on your market." },
            ].map((faq, i) => (
              <details key={i} className="group border border-border rounded-lg bg-card overflow-hidden">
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
      <section className="py-20 md:py-28 bg-card border-t border-border">
        <div className="container max-w-2xl text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight">
            Ready for More Leads?
          </h2>
          <p className="text-muted-foreground text-sm">
            20-minute call. We'll map out a campaign plan for your business — no commitment.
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
