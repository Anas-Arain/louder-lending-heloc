import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import HELOCForm from "@/components/HELOCForm";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

/**
 * Louder Lending HELOC Landing Page
 * 
 * Design Philosophy: Modern Professional + Conversion-Focused
 * - Dark charcoal background (#1a1a1a) with light text
 * - Deep red accents (#c41e3a) for CTAs and key highlights
 * - Personal trust through Pervis's presence and NMLS credentials
 * - Progressive disclosure through multi-step form
 * - Clear, benefit-driven copy
 */

export default function Home() {
  const scrollToForm = () => {
    document.getElementById("heloc-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-accent/60 bg-accent text-accent-foreground shadow-lg shadow-accent/20">
              <span className="font-black text-lg tracking-[-0.14em]">L/</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">Louder Lending</h1>
              <p className="text-xs text-muted-foreground">NMLS #2462688</p>
            </div>
          </div>
          <Button 
            variant="default" 
            size="sm"
            onClick={scrollToForm}
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(/manus-storage/hero-bg_dbea3a92.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
        <div className="relative z-10 container max-w-3xl">
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
              <p className="text-sm font-medium text-accent">HELOC Solutions</p>
            </div>
            <div className="h-1 w-14 bg-accent" aria-hidden="true" />
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Access Your Home Equity Without Refinancing
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              See what HELOC options may be available to you. Explore a way to access home equity while keeping your current mortgage in place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={scrollToForm}
              >
                See My HELOC Options
                <ChevronDown className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => document.getElementById("why-heloc")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why HELOC Section */}
      <section id="why-heloc" className="py-20 bg-card">
        <div className="container max-w-4xl">
          <div className="text-center mb-16">
            <div className="mx-auto mb-5 h-1 w-12 bg-accent" aria-hidden="true" />
            <h2 className="text-4xl font-bold mb-4">Why Homeowners Consider a HELOC</h2>
            <p className="text-lg text-muted-foreground">
              A HELOC gives you flexible access to your home's equity for the things that matter most.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Home Improvements",
                description: "Renovate, upgrade, or expand your home with the funds you need."
              },
              {
                title: "Debt Consolidation",
                description: "Combine high-interest debts into one manageable payment."
              },
              {
                title: "Major Expenses",
                description: "Cover unexpected costs or planned large purchases with confidence."
              },
              {
                title: "Investment Opportunities",
                description: "Access capital for investments or business ventures."
              }
            ].map((item, i) => (
              <Card key={i} className="p-6 bg-background border-border hover:border-accent/50 transition-colors">
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-background">
        <div className="container max-w-4xl">
          <div className="text-center mb-16">
            <div className="mx-auto mb-5 h-1 w-12 bg-accent" aria-hidden="true" />
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">
              Three simple steps to explore your HELOC options.
            </p>
          </div>
          <div className="mb-12 overflow-hidden rounded-lg border border-border bg-card">
            <img src="/manus-storage/how-it-works-illustration_0d62eed7.png" alt="Illustration of answering questions, reviewing options, and connecting with a lending professional" className="h-56 w-full object-cover opacity-90" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Answer a Few Questions",
                description: "Tell us about your home equity, credit, income, and property value. Takes just a few minutes."
              },
              {
                step: "2",
                title: "Review Available Options",
                description: "We'll show you what HELOC options may be available to you based on your situation."
              },
              {
                step: "3",
                title: "Connect with Pervis",
                description: "Our team will reach out to discuss your options and next steps in detail."
              }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-6 -right-4 w-8 h-0.5 bg-gradient-to-r from-accent to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Louder Lending Section */}
      <section className="py-20 bg-card">
        <div className="container max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-5 h-1 w-12 bg-accent" aria-hidden="true" />
              <h2 className="text-4xl font-bold mb-6">Why Choose Louder Lending?</h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Pervis-led guidance</h3>
                    <p className="text-muted-foreground">Pervis Louder is identified on the brand's Linktree as a mortgage consultant with NMLS #2462688.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">A Personal Starting Point</h3>
                    <p className="text-muted-foreground">The first step is a short, straightforward conversation about your goals and situation.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Clear Communication</h3>
                    <p className="text-muted-foreground">The process is designed to make the next step easier to understand before you decide what to do.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Explore Possible Options</h3>
                    <p className="text-muted-foreground">Use the qualification flow to organize the details a lending professional may need to review your situation.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-background rounded-lg p-8 border border-border">
              <div className="text-center">
                <div className="mx-auto mb-5 overflow-hidden rounded-lg border border-border bg-card">
                  <img src="/manus-storage/pervis-louder-headshot_7969692a.png" alt="Pervis Louder, mortgage consultant at Louder Lending" className="h-64 w-full object-cover object-top" />
                </div>
                <h3 className="text-xl font-bold mb-2">Pervis Louder</h3>
                <p className="text-sm text-accent font-semibold mb-4">Mortgage Consultant</p>
                <p className="text-muted-foreground text-sm">NMLS #2462688 · Louder Lending</p>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  Louder Lending's Linktree presents Pervis Louder as a mortgage consultant and makes mortgage, HELOC, and call-booking options easy to find.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualification Form Section */}
      <section id="heloc-form" className="scroll-mt-24 py-20 bg-background">
        <div className="container max-w-2xl">
          <div className="text-center mb-12">
            <div className="mx-auto mb-5 h-1 w-12 bg-accent" aria-hidden="true" />
            <h2 className="text-4xl font-bold mb-4">See Your HELOC Options</h2>
            <p className="text-lg text-muted-foreground">
              Answer a few quick questions to explore what may be available to you.
            </p>
          </div>
          <HELOCForm />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-card">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <div className="mx-auto mb-5 h-1 w-12 bg-accent" aria-hidden="true" />
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Common questions about HELOCs and how they work.
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="what-is-heloc" className="border border-border rounded-lg px-6">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left">What is a HELOC?</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                A Home Equity Line of Credit (HELOC) is a flexible borrowing option that lets you access funds based on your home's equity. Unlike a traditional loan, you only pay interest on the amount you actually use.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="heloc-vs-refinance" className="border border-border rounded-lg px-6">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left">How is a HELOC different from refinancing?</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                With a HELOC, you keep your existing mortgage and its rate. You're simply accessing your home's equity as a separate line of credit. Refinancing replaces your entire mortgage, which may change your rate and terms.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="heloc-requirements" className="border border-border rounded-lg px-6">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left">What are the typical requirements for a HELOC?</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                Requirements vary by lender and may include your available equity, credit profile, income, property details, current mortgage, and other factors. A lending professional can explain which details matter for your situation.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="heloc-process" className="border border-border rounded-lg px-6">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left">How long does the HELOC process take?</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                The timeline depends on the lender, the property, the documentation requested, and your individual situation. A lending professional can explain what the next steps may look like.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="heloc-rates" className="border border-border rounded-lg px-6">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left">What rates and terms should I expect?</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                Rates and terms depend on your credit, equity, income, and current market conditions. We'll show you what options may be available based on your specific situation.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="heloc-flexibility" className="border border-border rounded-lg px-6">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left">Can I use a HELOC for anything?</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                Most lenders allow HELOCs for home improvements, debt consolidation, education, investments, and other major expenses. We can discuss what's allowed and help you find the right solution for your needs.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-background to-card">
        <div className="container max-w-3xl text-center">
          <div className="mx-auto mb-5 h-1 w-12 bg-accent" aria-hidden="true" />
          <h2 className="text-4xl font-bold mb-6">Ready to Explore Your Options?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            See what HELOC solutions may be available to you. It takes just a few minutes and does not guarantee approval or an offer.
          </p>
          <Button 
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
            onClick={scrollToForm}
          >
            Get Started Now
          </Button>
            <p className="text-sm text-muted-foreground mt-6">
            Questions? Use the form above to request a conversation with the lending team.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="mb-3 h-1 w-10 bg-accent" aria-hidden="true" />
              <h3 className="font-bold mb-4">Louder Lending</h3>
              <p className="text-sm text-muted-foreground">
                NMLS #2462688<br />
                Making home equity access simple.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-foreground">About</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Services</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#heloc-form" className="text-muted-foreground hover:text-foreground">Explore HELOC options</a></li>
                <li><a href="https://linktr.ee/LouderLending1" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">Louder Lending links</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Louder Lending. All rights reserved. NMLS #2462688</p>
            <p className="mt-2">This is not an offer to enter into an agreement. Not all customers will qualify. Information, rates and programs are subject to change without notice.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
