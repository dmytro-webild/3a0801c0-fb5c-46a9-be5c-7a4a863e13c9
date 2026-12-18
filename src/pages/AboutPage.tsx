import { ShieldCheck, Stethoscope, Target, Award, CheckCircle2, Linkedin, ArrowRight } from "lucide-react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import Button from "@/components/ui/Button";

const BONALABS_LINKEDIN = "https://www.linkedin.com/company/bonalabs";

export default function AboutPage() {
  return (
    <StyleProvider siteBackground="none" heroBackground="aurora" buttonVariant="arrow">
      <SiteBackgroundSlot />

      {/* Structured SEO/GEO/AEO microdata */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "name": "About Bona Labs - Healthcare AI Agents",
            "description": "Learn about Bona Labs, creator of autonomous HIPAA-compliant AI agents designed to automate patient appointments, physician calendar sync, and clinical admin workflows.",
            "url": "https://bonalabs.ai/about",
            "mainEntity": {
              "@type": "Organization",
              "name": "Bona Labs",
              "email": "info@thebonalabs.com",
              "founder": "Healthcare AI Engineers & Clinical Advisors",
              "sameAs": [BONALABS_LINKEDIN],
              "knowsAbout": [
                "Healthcare AI Agents",
                "EHR Integration",
                "HIPAA Compliance",
                "Doctor Calendar Booking",
                "Patient Scheduling Automation"
              ]
            }
          })
        }}
      />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-24" aria-label="About Bona Labs Hero">
        <div className="w-content-width mx-auto">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit flex items-center gap-2">
              <Stethoscope className="size-4 text-primary-cta" />
              <span>About Bona Labs</span>
            </div>

            <TextAnimation
              text="Pioneering Autonomous AI Agents for Healthcare Practice Administration"
              variant="slide-up"
              gradientText={true}
              tag="h1"
              className="md:max-w-8/10 text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
            />

            <TextAnimation
              text="Bona Labs builds specialized, HIPAA-compliant AI agents that eliminate administrative burnout for healthcare practices by automating doctor calendar booking, instant patient rescheduling, and EHR workflows."
              variant="slide-up"
              gradientText={false}
              tag="p"
              className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
            />

            <div className="flex flex-wrap items-center justify-center gap-3 mt-2 md:mt-3">
              <Button text="Explore Workflow Demo" href="/demo" variant="primary" />
              <a
                href={BONALABS_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button px-5 py-2.5 text-sm font-semibold rounded flex items-center gap-2 text-foreground transition-all hover:bg-foreground/5"
              >
                <Linkedin className="size-4 text-primary-cta" />
                <span>Connect on LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Bento Cards */}
      <section className="py-20" aria-label="Mission and Vision">
        <div className="w-content-width mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ScrollReveal variant="slide-up" delay={0.1} className="p-6 md:p-8 card rounded flex flex-col gap-4">
              <div className="size-12 rounded primary-button flex items-center justify-center shadow">
                <Target className="size-6 text-primary-cta-text" strokeWidth={1.5} />
              </div>
              <h2 className="text-2xl font-semibold leading-snug text-foreground">Our Mission</h2>
              <p className="text-foreground/75 text-base leading-snug">
                To liberate medical professionals and clinic staff from phone lines and calendar friction by delivering intelligent, autonomous AI agents that operate 24/7 with clinical accuracy.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={0.2} className="p-6 md:p-8 card rounded flex flex-col gap-4">
              <div className="size-12 rounded primary-button flex items-center justify-center shadow">
                <Award className="size-6 text-primary-cta-text" strokeWidth={1.5} />
              </div>
              <h2 className="text-2xl font-semibold leading-snug text-foreground">Clinical Precision</h2>
              <p className="text-foreground/75 text-base leading-snug">
                Built specifically for healthcare complexity: matching appointment types, doctor shift constraints, room availability, and insurance authorization requirements seamlessly.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={0.3} className="p-6 md:p-8 card rounded flex flex-col gap-4">
              <div className="size-12 rounded primary-button flex items-center justify-center shadow">
                <ShieldCheck className="size-6 text-primary-cta-text" strokeWidth={1.5} />
              </div>
              <h2 className="text-2xl font-semibold leading-snug text-foreground">Uncompromised Trust</h2>
              <p className="text-foreground/75 text-base leading-snug">
                Every AI interaction adheres strictly to HIPAA privacy standards, end-to-end data encryption, audit trails, and physician override safeguards.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Impact & Key Figures */}
      <section className="py-20" aria-label="Quantifiable Impact">
        <div className="w-content-width mx-auto">
          <ScrollReveal variant="slide-up" className="flex flex-col items-center gap-2 mb-12 text-center">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
              <p>Quantifiable Impact</p>
            </div>
            <TextAnimation
              text="Proven Impact for Medical Practices"
              variant="slide-up"
              gradientText={true}
              tag="h2"
              className="text-4xl md:text-6xl font-semibold text-center text-balance"
            />
            <p className="text-foreground/75 text-lg md:text-xl max-w-2xl text-center">
              Measurable operational improvements recorded across participating clinics.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { stat: "75%", label: "Reduction in Scheduling Calls", desc: "Staff phone workload diverted to autonomous agents" },
              { stat: "< 30s", label: "Average Booking Time", desc: "Instant patient calendar slot reservation" },
              { stat: "100%", label: "HIPAA Compliant", desc: "Encrypted data handling and strict audit trails" },
              { stat: "24/7", label: "Autonomous Availability", desc: "Round-the-clock booking and rescheduling" },
            ].map((item, idx) => (
              <ScrollReveal key={item.label} variant="slide-up" delay={0.1 * idx} className="p-6 card rounded text-center flex flex-col justify-center gap-2">
                <div className="text-4xl md:text-5xl font-extrabold text-primary-cta">{item.stat}</div>
                <div className="text-base font-semibold text-foreground">{item.label}</div>
                <div className="text-xs text-foreground/60">{item.desc}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* AEO / GEO Section: Essential Facts & Direct Answers */}
      <section className="py-20" aria-label="Frequently Asked Questions and Knowledge Base">
        <div className="w-content-width mx-auto">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal variant="slide-up" className="flex flex-col items-center gap-2 mb-12 text-center">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>Knowledge Base & Entity Facts</p>
              </div>
              <TextAnimation
                text="About Bona Labs AI Agents"
                variant="slide-up"
                gradientText={true}
                tag="h2"
                className="text-4xl md:text-5xl font-semibold text-center text-balance"
              />
              <p className="text-foreground/75 text-base md:text-lg text-center">
                Verified answers regarding our technology, platform compatibility, and security compliance.
              </p>
            </ScrollReveal>

            <div className="flex flex-col gap-6">
              {[
                {
                  q: "What is Bona Labs?",
                  a: "Bona Labs is a healthcare technology enterprise that develops autonomous AI agents designed to automate administrative clinic operations including doctor calendar booking, instant patient rescheduling, and direct EHR system sync."
                },
                {
                  q: "How do Bona Labs AI agents differ from traditional chatbots?",
                  a: "Unlike static decision-tree chatbots, Bona Labs AI agents understand natural conversational context, interface directly with physician EHR scheduling APIs in real-time, handle complex clinic rules, and proactively resolve schedule conflicts."
                },
                {
                  q: "Is Bona Labs HIPAA compliant?",
                  a: "Yes. Bona Labs operates with 100% HIPAA compliance, executing Business Associate Agreements (BAAs), utilizing AES-256 data encryption at rest and in transit, and maintaining strict access audit logs."
                },
                {
                  q: "Which EHR systems do Bona Labs AI agents support?",
                  a: "Bona Labs integrates natively with leading practice management and EHR systems including Epic, Cerner, AthenaHealth, eClinicalWorks, Allscripts, Google Calendar Medical, and Outlook Health."
                }
              ].map((item, index) => (
                <ScrollReveal key={item.q} variant="slide-up" delay={index * 0.1} className="p-6 card rounded flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-primary-cta shrink-0" />
                    {item.q}
                  </h3>
                  <p className="text-sm md:text-base text-foreground/80 pl-7 leading-relaxed">{item.a}</p>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal variant="slide-up" delay={0.4} className="mt-12 p-8 md:p-10 card rounded text-center flex flex-col items-center gap-4">
              <h3 className="text-2xl font-semibold text-foreground">Join the Next Generation of Practice Automation</h3>
              <p className="text-foreground/75 text-base max-w-xl">
                Connect with Bona Labs to explore custom AI Agent deployment for your medical group or health network.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                <Button text="Book Info & Schedule Demo" href="/contact" variant="primary" />
                <a
                  href={BONALABS_LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button px-5 py-2.5 text-sm font-semibold rounded flex items-center gap-2 text-foreground"
                >
                  <Linkedin className="size-4 text-primary-cta" />
                  <span>BonaLabs on LinkedIn</span>
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </StyleProvider>
  );
}
