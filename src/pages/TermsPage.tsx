import { ShieldCheck, FileText, Lock, Scale, Mail, Linkedin, ArrowRight } from "lucide-react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";

const BONALABS_LINKEDIN = "https://www.linkedin.com/company/bonalabs";

export default function TermsPage() {
  return (
    <StyleProvider siteBackground="none" heroBackground="aurora" buttonVariant="arrow">
      <SiteBackgroundSlot />

      {/* Structured SEO/GEO/AEO microdata */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Terms and Conditions - Bona Labs",
            "description": "Terms of Service and legal governance for Bona Labs Healthcare AI Agents, platform access, HIPAA compliance, and data privacy rights.",
            "url": "https://bonalabs.ai/terms",
            "publisher": {
              "@type": "Organization",
              "name": "Bona Labs",
              "url": "https://bonalabs.ai"
            }
          })
        }}
      />

      <section className="pt-32 pb-16 md:pt-40 md:pb-20" aria-label="Terms and Conditions Header">
        <div className="w-content-width mx-auto">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit flex items-center gap-2">
              <Scale className="size-4 text-primary-cta" />
              <span>Legal & Governance</span>
            </div>

            <TextAnimation
              text="Terms and Conditions of Service"
              variant="slide-up"
              gradientText={true}
              tag="h1"
              className="md:max-w-8/10 text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
            />

            <TextAnimation
              text="Effective Date: January 1, 2026. Please read these terms carefully before accessing or deploying Bona Labs AI agents."
              variant="slide-up"
              gradientText={false}
              tag="p"
              className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
            />
          </div>
        </div>
      </section>

      <section className="pb-24" aria-label="Terms Details">
        <div className="w-content-width mx-auto">
          <div className="max-w-4xl mx-auto flex flex-col gap-6">
            {/* Section 1 */}
            <ScrollReveal variant="slide-up" className="p-6 md:p-8 card rounded flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <FileText className="size-5 text-primary-cta shrink-0" />
                <h2 className="text-xl md:text-2xl font-semibold text-foreground">1. Acceptance of Terms</h2>
              </div>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                By accessing, licensing, or deploying Bona Labs platform capabilities, software integrations, or autonomous AI agents, medical practices, health systems, and users ("Client") agree to be legally bound by these Terms and Conditions. If you do not agree with all terms set forth herein, you may not use our services.
              </p>
            </ScrollReveal>

            {/* Section 2 */}
            <ScrollReveal variant="slide-up" delay={0.1} className="p-6 md:p-8 card rounded flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <ShieldCheck className="size-5 text-primary-cta shrink-0" />
                <h2 className="text-xl md:text-2xl font-semibold text-foreground">2. HIPAA Compliance & Patient Data Protection</h2>
              </div>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                Bona Labs operates as a Covered Business Associate under the Health Insurance Portability and Accountability Act (HIPAA). All patient health information (PHI) processed by our AI agents is encrypted using AES-256 standard protocols both in transit and at rest. Bona Labs executes formal Business Associate Agreements (BAAs) with licensed healthcare entities.
              </p>
              <ul className="list-disc pl-6 text-sm text-foreground/75 space-y-1 mt-2">
                <li>No patient data or clinical transcriptions are used to train foundational AI models outside client tenant isolation.</li>
                <li>Comprehensive security logging and audit trails are maintained for all agent operations.</li>
              </ul>
            </ScrollReveal>

            {/* Section 3 */}
            <ScrollReveal variant="slide-up" delay={0.15} className="p-6 md:p-8 card rounded flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Lock className="size-5 text-primary-cta shrink-0" />
                <h2 className="text-xl md:text-2xl font-semibold text-foreground">3. AI Agent Scope & Clinical Responsibility</h2>
              </div>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                Bona Labs AI agents perform practice administrative functions including appointment slot booking, calendar synchronization, shift management, and automated patient notifications. AI agents do not provide direct medical advice, clinical diagnosis, or emergency response services.
              </p>
              <p className="text-sm text-foreground/75 leading-relaxed">
                Practices are responsible for maintaining fallback staff oversight and establishing triage parameters for urgent medical conditions.
              </p>
            </ScrollReveal>

            {/* Section 4 */}
            <ScrollReveal variant="slide-up" delay={0.2} className="p-6 md:p-8 card rounded flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Scale className="size-5 text-primary-cta shrink-0" />
                <h2 className="text-xl md:text-2xl font-semibold text-foreground">4. System Availability & Service Level Commitments</h2>
              </div>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                Bona Labs targets 99.9% operational uptime for real-time EHR API synchronization and conversational booking agents. Scheduled maintenance is communicated in advance to administrative managers.
              </p>
            </ScrollReveal>

            {/* Section 5 */}
            <ScrollReveal variant="slide-up" delay={0.25} className="p-6 md:p-8 card rounded flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Mail className="size-5 text-primary-cta shrink-0" />
                <h2 className="text-xl md:text-2xl font-semibold text-foreground">5. Contact & Legal Inquiries</h2>
              </div>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                For legal inquiries, compliance documents, or BAA execution requests, please contact our legal team at{" "}
                <a href="mailto:info@thebonalabs.com" className="text-primary-cta underline font-semibold">
                  info@thebonalabs.com
                </a>{" "}
                or visit our official profile.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary-cta hover:underline transition-colors"
                >
                  <span>Contact Bona Labs Legal Support</span>
                  <ArrowRight className="size-4" />
                </a>
                <a
                  href={BONALABS_LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors"
                >
                  <Linkedin className="size-4 text-primary-cta" />
                  <span>BonaLabs Company Profile</span>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </StyleProvider>
  );
}
