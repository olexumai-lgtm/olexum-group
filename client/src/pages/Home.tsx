import Layout from "@/components/Layout";
import ChromeCard from "@/components/ChromeCard";
import MiniROICalculator from "@/components/MiniROICalculator";
import VoiceVault from "@/components/VoiceVault";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Mic, Calendar, Users, Phone } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [billingAnnual, setBillingAnnual] = useState(true);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663309562810/wPnnUysFkkXHVKXT.png" 
            alt="Abstract Chrome Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)]" />
        </div>

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wide border border-primary/20">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
              Accepting New Partners for Q1
            </div>
            
            <h1 className="text-5xl md:text-7xl font-sans font-bold leading-tight text-white tracking-tight">
              Your Complete <br />
              <span className="text-primary whitespace-nowrap">Lead-to-Revenue</span> System
            </h1>
            
            <p className="text-xl text-gray-400 max-w-xl leading-relaxed">
              Our AI-powered system captures inbound leads, qualifies them, books appointments, recovers no-shows, and requests reviews — all on autopilot.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button className="bg-white text-black hover:bg-gray-100 font-sans font-bold px-8 py-6 text-lg rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300" asChild>
                <a href="https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg" target="_blank" rel="noopener noreferrer">
                  <span className="relative z-10 flex items-center gap-2">
                    Schedule A Call <ArrowRight className="w-5 h-5" />
                  </span>
                  
                </a>
              </Button>
              
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/5 font-sans px-8 py-6 text-lg rounded-full backdrop-blur-sm" asChild>
                <a href="tel:+17207341044">
                  <span className="flex items-center gap-2">
                    <Phone className="w-5 h-5" /> Live Demo
                  </span>
                </a>
              </Button>
            </div>
          </div>
          
          {/* Hero Visual/Dashboard Mockup */}
          <div className="relative hidden lg:flex justify-center items-center">
            <VoiceVault />
          </div>
        </div>
      </section>

      {/* Industry Ticker */}
      <div className="w-full bg-black/50 border-y border-white/5 overflow-hidden py-4 backdrop-blur-sm relative z-20">
        <div className="flex animate-scroll whitespace-nowrap items-center">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex shrink-0 gap-16 items-center text-white/30 font-sans font-medium tracking-widest uppercase text-sm px-8">
              <span>Med Spas</span>
              <span>•</span>
              <span>HVAC & Plumbing</span>
              <span>•</span>
              <span>Dental Practices</span>
              <span>•</span>
              <span>Real Estate</span>
              <span>•</span>
              <span>Law Firms</span>
              <span>•</span>
              <span>Home Services</span>
              <span>•</span>
              <span>Chiropractors</span>
              <span>•</span>
              <span>Solar</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 relative">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-sans font-bold text-white mb-4 tracking-tight">
                One System. Every <span className="text-primary">Touchpoint.</span>
              </h2>
              <p className="text-muted-foreground max-w-md">
                Our AI systems are custom trained on your business knowledge to perform like your best employee, 24/7.
              </p>
            </div>
            <div className="h-[1px] flex-grow bg-white/10 mx-8 hidden md:block" />
            <div className="text-right">
              <span className="text-xs font-sans font-medium text-white/30 tracking-widest uppercase border border-white/10 px-3 py-1 rounded-full">System Modules</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ChromeCard className="h-full flex flex-col" glow>
              <div className="mb-6 relative h-48 overflow-hidden border border-white/5 group-hover:border-primary/20 transition-colors">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663309562810/zteEhYdAfOjdVyzk.png" alt="AI Voice Agent" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                <Mic className="absolute bottom-4 left-4 w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-sans font-bold text-white mb-3">AI Voice Receptionist</h3>
              <p className="text-muted-foreground mb-6 flex-grow">
                Human-sounding voice agents that handle inbound/outbound calls, answer FAQs, and qualify leads with zero wait time.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-primary" /> 24/7 Availability
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-primary" /> Custom Knowledge Base
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-primary" /> Natural Conversation
                </li>
              </ul>
            </ChromeCard>

            <ChromeCard className="h-full flex flex-col" glow>
              <div className="mb-6 relative h-48 overflow-hidden border border-white/5 group-hover:border-primary/20 transition-colors">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663309562810/oczVkEwuaUtBTpvh.png" alt="Calendar Integration" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                <Calendar className="absolute bottom-4 left-4 w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-sans font-bold text-white mb-3">Auto-Booking System</h3>
              <p className="text-muted-foreground mb-6 flex-grow">
                Seamlessly integrates with your existing calendar to book appointments in real-time while you sleep.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-primary" /> Real-time Sync
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-primary" /> Double-booking Prevention
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-primary" /> Automated Reminders
                </li>
              </ul>
            </ChromeCard>

            <ChromeCard className="h-full flex flex-col" glow>
              <div className="mb-6 relative h-48 overflow-hidden border border-white/5 group-hover:border-primary/20 transition-colors">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663309562810/agCiXqykykkHeZXx.png" alt="Lead Nurturing" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                <Users className="absolute bottom-4 left-4 w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-sans font-bold text-white mb-3">Lead Nurturing</h3>
              <p className="text-muted-foreground mb-6 flex-grow">
                Automated follow-up sequences that warm up leads and request reviews after successful appointments.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-primary" /> Instant Follow-up
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-primary" /> Review Requests
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-primary" /> Long-term Nurture
                </li>
              </ul>
            </ChromeCard>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-sans font-bold text-white mb-4 tracking-tight">
                Deployment <span className="text-primary">Costs</span>
              </h2>
              <p className="text-muted-foreground max-w-md">
                Transparent pricing for enterprise-grade AI infrastructure.
              </p>
            </div>
            <div className="h-[1px] flex-grow bg-white/10 mx-8 hidden md:block" />
            <div className="text-right">
              <span className="text-xs font-sans font-medium text-white/30 tracking-widest uppercase border border-white/10 px-3 py-1 rounded-full">Investment</span>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4">
            {/* Billing Toggle */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full p-1">
                <button
                  onClick={() => setBillingAnnual(false)}
                  className={`px-5 py-2 rounded-full text-sm font-sans font-medium transition-all ${
                    !billingAnnual
                      ? "bg-white/10 text-white shadow-sm"
                      : "text-muted-foreground hover:text-white"
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingAnnual(true)}
                  className={`px-5 py-2 rounded-full text-sm font-sans font-medium transition-all flex items-center gap-2 ${
                    billingAnnual
                      ? "bg-primary text-white shadow-sm"
                      : "text-muted-foreground hover:text-white"
                  }`}
                >
                  Annual
                  <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide">RECOMMENDED</span>
                </button>
              </div>
            </div>

            <div className="relative">
              <span className="absolute -top-3.5 -right-3.5 z-10 text-[11px] font-sans font-bold text-white bg-primary px-3 py-1.5 rounded-[10px] tracking-wide uppercase whitespace-nowrap shadow-lg">14 Days Free</span>
              <ChromeCard className="border-primary/30 shadow-[0_0_50px_-20px_rgba(59,130,246,0.3)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-4">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-3xl font-sans font-bold text-white">Core System</h3>
                      <span className="text-[10px] font-sans font-bold text-primary bg-primary/10 border border-primary/30 px-2 py-0.5 rounded-full tracking-wide uppercase whitespace-nowrap">2-Week Free Trial</span>
                    </div>
                    <p className="text-muted-foreground mt-2">Complete AI Receptionist Setup</p>
                  </div>

                  {billingAnnual ? (
                    <>
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-sans font-bold text-white tracking-tight">$5,000</span>
                        <span className="text-muted-foreground">/ year</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Paid upfront, all-inclusive — no separate setup fee.</p>
                      <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-sans font-medium px-4 py-2 rounded-full">
                        Save $3,200/yr vs monthly
                      </div>
                      <p className="text-sm text-muted-foreground italic border-l border-white/20 pl-3">
                        *Financing options available for qualified partners.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-sans font-bold text-white tracking-tight">$1,000</span>
                        <span className="text-muted-foreground">Setup Fee</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-sans font-bold text-primary tracking-tight">$600</span>
                        <span className="text-muted-foreground">/ month retainer</span>
                      </div>
                      <p className="text-sm text-muted-foreground italic border-l border-white/20 pl-3">
                        *Financing options available for qualified partners.
                      </p>
                    </>
                  )}

                  <Button className="w-full bg-white text-black hover:bg-gray-100 font-sans font-bold py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all" asChild>
                    <a href="https://api.leadconnectorhq.com/widget/booking/g5Gko1Ht8zeUQB8XIAbg" target="_blank" rel="noopener noreferrer">
                      Initialize Setup
                    </a>
                  </Button>
                </div>
                
                <div className="space-y-4 border-l border-white/10 pl-0 md:pl-12 pt-8 md:pt-0 border-t md:border-t-0 mt-8 md:mt-0">
                  <h4 className="font-sans font-bold text-white tracking-tight mb-4">System Capabilities:</h4>
                  
                  {[
                    "Full AI Voice Agent Configuration",
                    "Calendar & CRM Integration",
                    "Custom Knowledge Base Training",
                    "Lead Nurturing Workflows",
                    "Review Request Automation",
                    "Monthly Performance Optimization",
                    "Priority Technical Support"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ChromeCard>
            </div>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground">Need enterprise level integrations or automations?</p>
              <a href="mailto:olexumai@gmail.com" className="text-primary hover:text-white transition-colors border-b border-primary/50 hover:border-white pb-1 inline-block mt-2">Contact us for a custom quote</a>
            </div>
          </div>
        </div>
      </section>

      {/* Cost of Inaction Section (Calculator) */}
      <section className="py-24 relative bg-gradient-to-b from-black via-gray-900/20 to-black border-y border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)] pointer-events-none" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Text Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 text-rose-400 text-sm font-medium tracking-wide border border-rose-500/20">
                <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                Revenue Leakage Alert
              </div>
              
              <h2 className="text-4xl md:text-5xl font-sans font-bold text-white leading-tight tracking-tight">
                The Cost of a <br />
                <span className="text-rose-500">Broken Lead Pipeline</span>
              </h2>
              
              <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
                Missed calls, slow follow-ups, no-show appointments, and zero reviews — every gap in your process is revenue walking out the door. See what it's actually costing you.
              </p>
              
              <div className="flex flex-col gap-4 border-l-2 border-white/10 pl-6 py-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white font-bold text-sm">1</div>
                  <p className="text-gray-300">80% of callers won't leave a voicemail.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white font-bold text-sm">2</div>
                  <p className="text-gray-300">They call the next business on Google immediately.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white font-bold text-sm">3</div>
                  <p className="text-gray-300">You lose the lifetime value of that customer forever.</p>
                </div>
              </div>
            </div>

            {/* Calculator Widget */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute -inset-4 bg-gradient-to-r from-rose-500/20 to-primary/20 blur-3xl opacity-30 rounded-full pointer-events-none" />
              <MiniROICalculator />
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 relative border-t border-white/5">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white mb-12 text-center tracking-tight">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Will it sound robotic?", a: "Not at all. Our AI uses advanced voice synthesis to sound indistinguishable from a human receptionist, complete with natural pauses, intonation, and empathy." },
              { q: "What industries do you support?", a: "We specialize in service-based businesses including Med Spas, HVAC, Dental Practices, Real Estate, and Law Firms—any business that relies on appointments and lead qualification." },
              { q: "Does it integrate with my CRM?", a: "Yes, we integrate seamlessly with major CRMs like GoHighLevel, Salesforce, HubSpot, and more to ensure every lead is instantly captured and updated in your system." }
            ].map((faq, i) => (
              <div key={i} className="group border border-white/10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors overflow-hidden">
                <details className="p-6 cursor-pointer">
                  <summary className="font-sans font-medium text-white flex justify-between items-center list-none">
                    {faq.q}
                    <span className="text-white/50 group-hover:text-white transition-colors">+</span>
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
