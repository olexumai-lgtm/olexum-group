import Layout from "@/components/Layout";
import ChromeCard from "@/components/ChromeCard";
import MiniROICalculator from "@/components/MiniROICalculator";
import VoiceVault from "@/components/VoiceVault";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Mic, Calendar, Users, Phone, Zap, Star, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-background">
        {/* Subtle decorative elements */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/3 blur-[100px] rounded-full pointer-events-none" />

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wide border border-primary/20">
              <span className="diamond-dot" />
              Accepting New Partners
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold leading-tight text-foreground tracking-tight">
              Your AI-Powered <br />
              <span className="text-primary">Lead-to-Booking</span> System
            </h1>

            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
              We build and run your entire lead generation and appointment booking pipeline — AI-driven ads, voice AI that books callers live, automated follow-up, and review requests. Done for you, $0 upfront, pay per booking.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button className="bg-primary text-white hover:bg-primary/90 font-sans font-bold px-8 py-6 text-lg rounded-full shadow-md hover:shadow-lg transition-all duration-300" asChild>
                <a href="https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg" target="_blank" rel="noopener noreferrer">
                  <span className="relative z-10 flex items-center gap-2">
                    Schedule A Call <ArrowRight className="w-5 h-5" />
                  </span>
                </a>
              </Button>

              <Button variant="outline" className="border-border text-foreground hover:bg-secondary font-sans px-8 py-6 text-lg rounded-full" asChild>
                <a href="tel:+17207341044">
                  <span className="flex items-center gap-2">
                    <Phone className="w-5 h-5" /> Live Demo
                  </span>
                </a>
              </Button>
            </div>

            {/* Trust signals */}
            <div className="flex items-center gap-6 pt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary" /> $0 Upfront</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary" /> Pay Per Booking</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary" /> Live in 7 Days</span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative hidden lg:flex justify-center items-center">
            <VoiceVault />
          </div>
        </div>
      </section>

      {/* Industry Ticker */}
      <div className="w-full bg-secondary/60 border-y border-border overflow-hidden py-4 relative z-20">
        <div className="flex animate-scroll whitespace-nowrap items-center">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex shrink-0 gap-16 items-center text-muted-foreground/60 font-sans font-medium tracking-widest uppercase text-sm px-8">
              <span>Med Spas</span>
              <span className="diamond-dot scale-75 opacity-40" />
              <span>HVAC & Plumbing</span>
              <span className="diamond-dot scale-75 opacity-40" />
              <span>Dental Practices</span>
              <span className="diamond-dot scale-75 opacity-40" />
              <span>Real Estate</span>
              <span className="diamond-dot scale-75 opacity-40" />
              <span>Law Firms</span>
              <span className="diamond-dot scale-75 opacity-40" />
              <span>Home Services</span>
              <span className="diamond-dot scale-75 opacity-40" />
              <span>Chiropractors</span>
              <span className="diamond-dot scale-75 opacity-40" />
              <span>Solar</span>
              <span className="diamond-dot scale-75 opacity-40" />
            </div>
          ))}
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 relative bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-sm font-sans font-medium text-primary tracking-widest uppercase mb-4">The Full System</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 tracking-tight">
              One System. Every Touchpoint.
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              From first click to five-star review — we handle every step so you never lose another lead.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ChromeCard className="h-full flex flex-col" glow>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-3">AI Lead Generation</h3>
              <p className="text-muted-foreground mb-6 flex-grow">
                Targeted ad campaigns built and managed by AI — optimized daily to drive qualified leads straight into your pipeline.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-primary" /> AI-Optimized Ad Campaigns
                </li>
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-primary" /> Lead Qualification
                </li>
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-primary" /> CRM Auto-Sync
                </li>
              </ul>
            </ChromeCard>

            <ChromeCard className="h-full flex flex-col border-primary/30" glow>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
                <Mic className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-3">Voice AI Booking</h3>
              <p className="text-muted-foreground mb-6 flex-grow">
                A human-sounding AI agent answers calls 24/7, qualifies leads, and books appointments directly into your calendar.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-primary" /> 24/7 Call Handling
                </li>
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-primary" /> Real-Time Calendar Sync
                </li>
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-primary" /> Natural Conversation
                </li>
              </ul>
            </ChromeCard>

            <ChromeCard className="h-full flex flex-col" glow>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-3">Automated Follow-Up</h3>
              <p className="text-muted-foreground mb-6 flex-grow">
                No-show recovery, appointment reminders, post-visit review requests — all automated, all branded to your business.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-primary" /> No-Show Recovery
                </li>
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-primary" /> Review Requests
                </li>
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <Check className="w-4 h-4 text-primary" /> Long-Term Nurture
                </li>
              </ul>
            </ChromeCard>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 bg-secondary/40 border-y border-border">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-sm font-sans font-medium text-primary tracking-widest uppercase mb-4">How It Works</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 tracking-tight">
              Live in Days, Not Months
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Strategy Call", desc: "We learn your business, ideal customer, and booking flow. You answer questions — we do the rest." },
              { step: "02", title: "We Build Everything", desc: "AI voice agent, ad campaigns, follow-up sequences, CRM integration — built and tested in days." },
              { step: "03", title: "Bookings Start Flowing", desc: "Your system goes live. You only pay when a qualified appointment hits your calendar." },
            ].map((item) => (
              <div key={item.step} className="text-center space-y-4">
                <div className="text-5xl font-serif font-bold text-primary/20">{item.step}</div>
                <h3 className="text-xl font-serif font-bold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 md:py-32 relative bg-background">
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <p className="text-sm font-sans font-medium text-primary tracking-widest uppercase mb-4">Pricing</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 tracking-tight">
              $0 Upfront. Pay Per Booking.
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              No setup fees. No monthly retainers. We build and run your system, and you only pay when we deliver a qualified appointment.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <ChromeCard className="border-primary/30 shadow-[0_4px_40px_-12px_rgba(196,162,101,0.15)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-4">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-3xl font-serif font-bold text-foreground">Done-For-You System</h3>
                    <p className="text-muted-foreground mt-2">Everything included. Zero risk.</p>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-serif font-bold text-foreground tracking-tight">$0</span>
                    <span className="text-muted-foreground">upfront</span>
                  </div>
                  <p className="text-lg text-primary font-sans font-medium">Pay only when a booking lands on your calendar.</p>

                  <Button className="w-full bg-primary text-white hover:bg-primary/90 font-sans font-bold py-6 text-lg rounded-full shadow-md hover:shadow-lg transition-all" asChild>
                    <a href="https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg" target="_blank" rel="noopener noreferrer">
                      Get Started
                    </a>
                  </Button>
                </div>

                <div className="space-y-4 border-l-0 md:border-l border-border pl-0 md:pl-12 pt-8 md:pt-0 border-t md:border-t-0 mt-8 md:mt-0">
                  <h4 className="font-sans font-bold text-foreground tracking-tight mb-4 text-sm uppercase">What You Get:</h4>

                  {[
                    "AI-Powered Ad Campaigns",
                    "Voice AI Agent (24/7 Booking)",
                    "Calendar & CRM Integration",
                    "Custom Knowledge Base Training",
                    "No-Show Recovery Sequences",
                    "Review Request Automation",
                    "Monthly Performance Reports"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-foreground/80 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ChromeCard>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground">Need enterprise-level integrations or custom automations?</p>
              <a href="mailto:olexumai@gmail.com" className="text-primary hover:text-foreground transition-colors border-b border-primary/50 hover:border-foreground pb-1 inline-block mt-2">Contact us for a custom quote</a>
            </div>
          </div>
        </div>
      </section>

      {/* Cost of Inaction Section (Calculator) */}
      <section className="py-24 relative bg-secondary/30 border-y border-border">
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Text Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-destructive/10 text-destructive text-sm font-medium tracking-wide border border-destructive/20">
                <span className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
                Revenue Leakage Alert
              </div>

              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight tracking-tight">
                The Cost of a <br />
                <span className="text-destructive">Broken Lead Pipeline</span>
              </h2>

              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Missed calls, slow follow-ups, no-show appointments, and zero reviews — every gap in your process is revenue walking out the door.
              </p>

              <div className="flex flex-col gap-4 border-l-2 border-border pl-6 py-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-foreground font-bold text-sm border border-border">1</div>
                  <p className="text-foreground/80">80% of callers won't leave a voicemail.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-foreground font-bold text-sm border border-border">2</div>
                  <p className="text-foreground/80">They call the next business on Google immediately.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-foreground font-bold text-sm border border-border">3</div>
                  <p className="text-foreground/80">You lose the lifetime value of that customer forever.</p>
                </div>
              </div>
            </div>

            {/* Calculator Widget */}
            <div className="relative flex justify-center lg:justify-end">
              <MiniROICalculator />
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 relative bg-background">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-sm font-sans font-medium text-primary tracking-widest uppercase mb-4">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "What does 'pay per booking' mean exactly?", a: "You pay a flat fee for each qualified appointment that lands on your calendar. No monthly retainers, no setup fees, no ad spend markups. If we don't book, you don't pay." },
              { q: "Will the voice AI sound robotic?", a: "Not at all. Our AI uses advanced voice synthesis to sound indistinguishable from a trained receptionist, with natural pauses, intonation, and context awareness." },
              { q: "What industries do you support?", a: "We specialize in service-based businesses including Med Spas, HVAC, Dental Practices, Real Estate, and Law Firms — any business that relies on appointments and lead qualification." },
              { q: "How fast can I be live?", a: "Most partners are fully live within 5-7 business days. We handle all setup — voice agent training, ad creative, CRM integration, and follow-up sequences." },
              { q: "Does it integrate with my CRM?", a: "Yes. We integrate with GoHighLevel, Salesforce, HubSpot, and most major CRMs so every lead is captured and every booking is synced in real time." }
            ].map((faq, i) => (
              <div key={i} className="group border border-border rounded-lg bg-card hover:border-primary/30 transition-colors overflow-hidden">
                <details className="p-6 cursor-pointer">
                  <summary className="font-sans font-medium text-foreground flex justify-between items-center list-none">
                    {faq.q}
                    <span className="text-muted-foreground group-hover:text-primary transition-colors ml-4 shrink-0">+</span>
                  </summary>
                  <p className="mt-4 text-muted-foreground leading-relaxed text-sm">
                    {faq.a}
                  </p>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
