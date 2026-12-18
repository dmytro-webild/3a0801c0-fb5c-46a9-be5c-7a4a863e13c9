import { useState } from "react";
import { Mail, Linkedin, Clock, ShieldCheck, CheckSquare, Square } from "lucide-react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import { useSiteForm } from "@/components/kit/submitForm";

const BONALABS_LINKEDIN = "https://www.linkedin.com/company/bonalabs";

export default function ContactPage() {
  const form = useSiteForm();
  const [consented, setConsented] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!consented) {
      e.preventDefault();
      setConsentError(true);
      return;
    }
    setConsentError(false);
    form.onSubmit(e);
  };

  return (
    <StyleProvider siteBackground="none" heroBackground="aurora" buttonVariant="arrow">
      <SiteBackgroundSlot />

      {/* Structured SEO/GEO/AEO microdata */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact Bona Labs - Healthcare AI Agents Demo & Inquiry",
            "description": "Get in touch with Bona Labs to book a demo or request information on deploying autonomous HIPAA-compliant AI agents for healthcare practice administration.",
            "url": "https://bonalabs.ai/contact",
            "mainEntity": {
              "@type": "Organization",
              "name": "Bona Labs",
              "email": "info@thebonalabs.com",
              "sameAs": [BONALABS_LINKEDIN]
            }
          })
        }}
      />

      <section className="pt-32 pb-16 md:pt-40 md:pb-20" aria-label="Contact Bona Labs Header">
        <div className="w-content-width mx-auto">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit flex items-center gap-2">
              <Mail className="size-4 text-primary-cta" />
              <span>Get in Touch</span>
            </div>

            <TextAnimation
              text="Contact Bona Labs & Book AI Agent Demo"
              variant="slide-up"
              gradientText={true}
              tag="h1"
              className="md:max-w-8/10 text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
            />

            <TextAnimation
              text="Connect with our healthcare technology specialists to discuss custom AI Agent deployment for doctor calendar booking, patient scheduling, and EHR integration."
              variant="slide-up"
              gradientText={false}
              tag="p"
              className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
            />
          </div>
        </div>
      </section>

      <section className="pb-24" aria-label="Contact Form and Details">
        <div className="w-content-width mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Details Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <ScrollReveal variant="slide-up" className="p-6 md:p-8 card rounded flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-primary-cta uppercase tracking-wider">Direct Connect</span>
                  <h2 className="text-2xl font-semibold text-foreground">Bona Labs Headquarters</h2>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    Our clinical technology advisors operate 24/7 to support medical groups and health systems nationwide.
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <a
                    href="mailto:info@thebonalabs.com"
                    className="p-4 card rounded flex items-center gap-4 hover:border-primary-cta transition-colors group"
                  >
                    <div className="p-3 rounded-lg bg-foreground/5 text-primary-cta border border-foreground/10 flex items-center justify-center group-hover:bg-primary-cta group-hover:text-primary-cta-text transition-colors">
                      <Mail className="size-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-foreground/60">Official Email Inquiry</span>
                      <span className="text-base font-semibold text-foreground group-hover:text-primary-cta transition-colors">
                        info@thebonalabs.com
                      </span>
                    </div>
                  </a>

                  <a
                    href={BONALABS_LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 card rounded flex items-center gap-4 hover:border-primary-cta transition-colors group"
                  >
                    <div className="p-3 rounded-lg primary-button text-primary-cta-text flex items-center justify-center">
                      <Linkedin className="size-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-foreground/60">Official Company Profile</span>
                      <span className="text-base font-semibold text-foreground group-hover:text-primary-cta transition-colors">
                        BonaLabs on LinkedIn
                      </span>
                    </div>
                  </a>

                  <div className="p-4 card rounded flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-foreground/5 text-primary-cta border border-foreground/10 flex items-center justify-center">
                      <ShieldCheck className="size-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-foreground/60">HIPAA & Security Standard</span>
                      <span className="text-sm font-semibold text-foreground">100% Encrypted & BAA Ready</span>
                    </div>
                  </div>

                  <div className="p-4 card rounded flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-foreground/5 text-primary-cta border border-foreground/10 flex items-center justify-center">
                      <Clock className="size-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-foreground/60">Support Hours</span>
                      <span className="text-sm font-semibold text-foreground">24/7 Autonomous AI & Advisory Support</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" delay={0.1} className="h-64 card rounded overflow-hidden relative">
                <ImageOrVideo
                  imageSrc="https://img.b2bpic.net/free-photo/doctor-with-stethoscope-tablet_23-2148168370.jpg?_wi=2"
                  className="absolute inset-0 size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent p-6 flex flex-col justify-end">
                  <h3 className="text-lg font-semibold text-foreground">Schedule a Live EHR Integration Review</h3>
                  <p className="text-xs text-foreground/80 mt-1">See how our AI agents sync with Epic, Cerner, AthenaHealth, and Google Calendar.</p>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form Column with Consent Checkbox */}
            <div className="lg:col-span-7">
              <ScrollReveal variant="slide-up" delay={0.15} className="p-6 md:p-10 card rounded">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {form.honeypot}

                  <div className="flex flex-col gap-1">
                    <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Request AI Agent Demo</h2>
                    <p className="text-sm md:text-base text-foreground/75">Fill in your details below and a Bona Labs specialist will reach out within 2 hours.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="fullName" className="text-xs font-semibold text-foreground/80">
                        Full Name <span className="text-primary-cta">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Dr. Sarah Chen"
                        required
                        className="w-full px-4 py-3 text-sm bg-card text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-cta/30 focus:border-primary-cta card rounded transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-foreground/80">
                        Work Email <span className="text-primary-cta">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder=""
                        required
                        className="w-full px-4 py-3 text-sm bg-card text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-cta/30 focus:border-primary-cta card rounded transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="practiceName" className="text-xs font-semibold text-foreground/80">
                        Clinic / Practice Name <span className="text-primary-cta">*</span>
                      </label>
                      <input
                        id="practiceName"
                        name="practiceName"
                        type="text"
                        placeholder="Apex Health Network"
                        required
                        className="w-full px-4 py-3 text-sm bg-card text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-cta/30 focus:border-primary-cta card rounded transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-xs font-semibold text-foreground/80">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder=""
                        className="w-full px-4 py-3 text-sm bg-card text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-cta/30 focus:border-primary-cta card rounded transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-semibold text-foreground/80">
                      Practice Administrative Requirements
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us about your current scheduling volume, EHR system, and AI automation goals..."
                      className="w-full px-4 py-3 text-sm bg-card text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-cta/30 focus:border-primary-cta resize-none card rounded transition-colors"
                    />
                  </div>

                  {/* MANDATORY CONSENT CHECKBOX */}
                  <div className="flex flex-col gap-2 p-4 card rounded bg-background/60 border border-border/80">
                    <label className="flex items-start gap-3 cursor-pointer select-none group">
                      <input
                        type="checkbox"
                        checked={consented}
                        onChange={(e) => {
                          setConsented(e.target.checked);
                          if (e.target.checked) setConsentError(false);
                        }}
                        required
                        className="sr-only"
                      />
                      <div className="mt-0.5 shrink-0 text-primary-cta">
                        {consented ? (
                          <CheckSquare className="size-5 text-primary-cta" />
                        ) : (
                          <Square className="size-5 text-foreground/40 group-hover:text-foreground/70 transition-colors" />
                        )}
                      </div>
                      <span className="text-xs md:text-sm text-foreground/85 leading-relaxed">
                        I consent to Bona Labs storing and processing my submitted information to contact me regarding healthcare AI agent deployment, and I agree to the{" "}
                        <a href="/terms" className="text-primary-cta font-medium hover:underline">
                          Terms and Conditions
                        </a>{" "}
                        and Privacy Policy.
                      </span>
                    </label>
                    {consentError && (
                      <p className="text-xs font-semibold text-red-500 pl-8">
                        Please check the consent box before submitting your inquiry.
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={form.sending}
                    className="flex items-center justify-center w-full h-12 px-6 text-base font-semibold primary-button text-primary-cta-text rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-[0.99] shadow"
                  >
                    {form.sending ? "Submitting Inquiry..." : "Submit Demo Request"}
                  </button>

                  {form.sent && (
                    <p className="text-sm text-emerald-800 text-center font-medium bg-emerald-500/10 py-3 px-4 rounded border border-emerald-500/30">
                      Thank you! Your request has been received. Our team will contact you shortly.
                    </p>
                  )}

                  {form.failed && (
                    <p className="text-sm text-red-800 text-center font-medium bg-red-500/10 py-3 px-4 rounded border border-red-500/30">
                      {form.error || "Failed to send request. Please try again."}
                    </p>
                  )}
                </form>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </StyleProvider>
  );
}
