import { useState } from "react";
import { Bot, RefreshCw, CheckCircle2, User, MessageSquare, Database, BellRing, Sparkles, Linkedin } from "lucide-react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import Button from "@/components/ui/Button";

const BONALABS_LINKEDIN = "https://www.linkedin.com/company/bonalabs";

const WORKFLOW_STEPS = [
  {
    id: "step-1",
    stepNumber: "01",
    title: "Patient Inbound Intake & Voice Triage",
    subtitle: "24/7 Conversational AI Agent Triage",
    icon: MessageSquare,
    badge: "Omnichannel Inbound",
    description:
      "A patient sends an SMS or calls after clinic hours. The AI Agent greets the patient, collects symptoms or visit reason, and verifies basic insurance details.",
    visual: {
      type: "chat",
      messages: [
        { sender: "patient", text: "Hi, I need an urgent cardiology check-up with Dr. Sarah Chen next Tuesday morning." },
        { sender: "agent", text: "Hello! I can certainly assist you with Dr. Chen's cardiology schedule. Let me verify Dr. Chen's open morning slots and confirm your insurance coverage." },
      ],
      metrics: [
        { label: "Intake Speed", value: "< 5s" },
        { label: "Channel", value: "SMS / Voice / Web" }
      ]
    }
  },
  {
    id: "step-2",
    stepNumber: "02",
    title: "Real-Time EHR & Doctor Calendar Query",
    subtitle: "Native Interoperability with Epic, Cerner & AthenaHealth",
    icon: Database,
    badge: "EHR Sync",
    description:
      "The AI Agent queries the practice management calendar via secure FHIR / REST APIs, matching physician shift preferences, appointment duration rules, and room availability.",
    visual: {
      type: "system",
      payload: {
        provider: "Dr. Sarah Chen, MD (Cardiology)",
        targetDate: "2026-03-24",
        ehrStatus: "CONNECTED (Epic Systems API v4)",
        matchingSlots: ["09:30 AM EST", "11:15 AM EST"],
        hipaaCheck: "VERIFIED (AES-256 Encrypted Token)"
      },
      metrics: [
        { label: "EHR Latency", value: "120ms" },
        { label: "Protocol", value: "HL7 / FHIR" }
      ]
    }
  },
  {
    id: "step-3",
    stepNumber: "03",
    title: "Instant Confirmation & Smart Reminders",
    subtitle: "Automated Calendar Invites & Digital Intake Forms",
    icon: BellRing,
    badge: "Patient Dispatch",
    description:
      "Upon patient selection, the AI Agent reserves the calendar slot, sends instant SMS confirmation with iCal/Google Calendar files, and links pre-visit intake forms.",
    visual: {
      type: "chat",
      messages: [
        { sender: "agent", text: "Dr. Chen is available on Tuesday, March 24th at 9:30 AM. Would you like me to reserve this slot?" },
        { sender: "patient", text: "Yes, 9:30 AM works perfectly." },
        { sender: "agent", text: "Confirmed! Your appointment with Dr. Sarah Chen is scheduled for Tuesday at 9:30 AM. Calendar invite sent to your phone." }
      ],
      metrics: [
        { label: "No-Show Drop", value: "-45%" },
        { label: "Intake Form Pre-fill", value: "88%" }
      ]
    }
  },
  {
    id: "step-4",
    stepNumber: "04",
    title: "Proactive Cancellation & Waitlist Refill",
    subtitle: "Automated Slot Re-allocation in Under 2 Minutes",
    icon: RefreshCw,
    badge: "Smart Auto-Refill",
    description:
      "When a patient cancels or reschedules, the AI Agent detects the newly opened slot and instantly alerts waitlisted patients to fill the vacancy.",
    visual: {
      type: "chat",
      messages: [
        { sender: "system", text: "[System Alert] Patient John D. cancelled 2:00 PM slot for Wednesday." },
        { sender: "agent", text: "Hi Maria! An earlier appointment with Dr. Chen opened up for Wednesday at 2:00 PM. Would you like to switch to this slot?" },
        { sender: "patient", text: "Yes please, move me to 2:00 PM!" }
      ],
      metrics: [
        { label: "Slot Refill Rate", value: "94%" },
        { label: "Average Refill Time", value: "< 90s" }
      ]
    }
  },
  {
    id: "step-5",
    stepNumber: "05",
    title: "Post-Visit Summary & EHR Record Update",
    subtitle: "Seamless Practice Workflow Cycle Completion",
    icon: CheckCircle2,
    badge: "Full Cycle Complete",
    description:
      "After the appointment, the AI Agent sends automated follow-up instructions, satisfaction check, and logs completed visit status back to the EHR.",
    visual: {
      type: "system",
      payload: {
        appointmentId: "APT-88942-BONA",
        status: "COMPLETED",
        ehrWriteback: "SUCCESS (Patient record updated)",
        followUpScheduled: "3 Months (Recall Agent Active)"
      },
      metrics: [
        { label: "Admin Time Saved", value: "15 hrs/week" },
        { label: "Patient Satisfaction", value: "4.9/5" }
      ]
    }
  }
];

export default function DemoPage() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const activeStep = WORKFLOW_STEPS[activeStepIndex];

  return (
    <StyleProvider siteBackground="none" heroBackground="aurora" buttonVariant="arrow">
      <SiteBackgroundSlot />

      {/* Structured SEO/GEO/AEO microdata */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "Bona Labs Healthcare AI Agent Workflow Demo",
            "description": "Interactive demonstration showing how Bona Labs AI agents automate patient appointment booking, EHR calendar sync, instant rescheduling, and proactive slot refill.",
            "step": WORKFLOW_STEPS.map((s, idx) => ({
              "@type": "HowToStep",
              "position": idx + 1,
              "name": s.title,
              "text": s.description
            }))
          })
        }}
      />

      <section className="pt-32 pb-16 md:pt-40 md:pb-20" aria-label="Demo Header">
        <div className="w-content-width mx-auto">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit flex items-center gap-2">
              <Sparkles className="size-4 text-primary-cta" />
              <span>Interactive Workflow Experience</span>
            </div>

            <TextAnimation
              text="End-to-End Healthcare AI Agent Workflow"
              variant="slide-up"
              gradientText={true}
              tag="h1"
              className="md:max-w-8/10 text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
            />

            <TextAnimation
              text="Experience how Bona Labs AI agents operate across the entire patient lifecycle—from initial intake to real-time EHR calendar sync and automated slot refill."
              variant="slide-up"
              gradientText={false}
              tag="p"
              className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
            />
          </div>
        </div>
      </section>

      {/* Interactive Workflow Stepper Section */}
      <section className="pb-24" aria-label="Interactive Workflow Steps">
        <div className="w-content-width mx-auto">
          {/* Stepper Navigation Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
            {WORKFLOW_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-4 rounded text-left transition-all cursor-pointer flex flex-col justify-between min-h-[110px] ${
                    isActive
                      ? "primary-button text-primary-cta-text rounded shadow"
                      : "card rounded bg-card hover:bg-foreground/5 text-foreground/80"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`text-xs font-bold ${isActive ? "text-primary-cta-text" : "text-foreground/50"}`}>
                      STEP {step.stepNumber}
                    </span>
                    <Icon className={`size-4 ${isActive ? "text-primary-cta-text" : "text-foreground/40"}`} />
                  </div>
                  <span className={`text-xs md:text-sm font-semibold leading-tight mt-2 ${isActive ? "text-primary-cta-text" : "text-foreground"}`}>
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detailed Workflow Stage Display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Step Explanation Card */}
            <ScrollReveal variant="slide-up" className="lg:col-span-5 p-6 md:p-8 card rounded flex flex-col justify-between">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 text-xs font-semibold card rounded w-fit text-primary-cta">
                    {activeStep.badge}
                  </div>
                  <span className="text-xs text-foreground/60">Step {activeStep.stepNumber} of 05</span>
                </div>

                <h2 className="text-2xl md:text-3xl font-semibold text-foreground leading-snug">{activeStep.title}</h2>
                <h3 className="text-sm font-semibold text-primary-cta">{activeStep.subtitle}</h3>

                <p className="text-sm md:text-base text-foreground/80 leading-relaxed mt-1">
                  {activeStep.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-border/60">
                  {activeStep.visual.metrics.map((m) => (
                    <div key={m.label} className="p-3 card rounded bg-background/50">
                      <span className="text-xs text-foreground/60 block">{m.label}</span>
                      <span className="text-lg font-bold text-primary-cta">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 mt-6 border-t border-border/60">
                <button
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2 text-xs font-semibold card rounded disabled:opacity-30 disabled:cursor-not-allowed hover:bg-foreground/5 transition-colors cursor-pointer"
                >
                  Previous Step
                </button>
                <div className="flex gap-1.5">
                  {WORKFLOW_STEPS.map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 rounded-full transition-all ${
                        i === activeStepIndex ? "w-6 bg-primary-cta" : "w-2 bg-foreground/20"
                      }`}
                    />
                  ))}
                </div>
                <button
                  disabled={activeStepIndex === WORKFLOW_STEPS.length - 1}
                  onClick={() => setActiveStepIndex((prev) => Math.min(WORKFLOW_STEPS.length - 1, prev + 1))}
                  className="px-4 py-2 text-xs font-semibold primary-button text-primary-cta-text rounded disabled:opacity-30 disabled:cursor-not-allowed transition-transform active:scale-[0.98] cursor-pointer"
                >
                  Next Step
                </button>
              </div>
            </ScrollReveal>

            {/* Simulated Live Interface Preview */}
            <ScrollReveal variant="slide-up" delay={0.1} className="lg:col-span-7 p-6 md:p-8 card rounded flex flex-col justify-between">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/60">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="text-xs text-foreground/60 font-mono pl-2">Bona AI Agent Terminal v4.2</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-primary-cta font-semibold font-mono">
                  <span className="w-2 h-2 rounded-full bg-primary-cta animate-pulse" />
                  LIVE SIMULATION
                </div>
              </div>

              {activeStep.visual.type === "chat" && (
                <div className="flex flex-col gap-4 my-auto py-4">
                  {activeStep.visual.messages?.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 max-w-[85%] ${
                        msg.sender === "patient" ? "ml-auto flex-row-reverse" : "mr-auto"
                      }`}
                    >
                      <div
                        className={`p-2 rounded-full size-8 flex items-center justify-center shrink-0 ${
                          msg.sender === "patient" ? "bg-foreground/10 text-foreground" : "primary-button text-primary-cta-text"
                        }`}
                      >
                        {msg.sender === "patient" ? <User className="size-4" /> : <Bot className="size-4" />}
                      </div>
                      <div
                        className={`p-4 card rounded text-xs md:text-sm leading-relaxed ${
                          msg.sender === "patient"
                            ? "bg-foreground/5 text-foreground"
                            : "bg-primary-cta/10 text-foreground border border-primary-cta/30"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeStep.visual.type === "system" && (
                <div className="my-auto py-4">
                  <div className="p-4 rounded card bg-foreground/5 font-mono text-xs text-foreground overflow-x-auto space-y-2">
                    <div className="text-foreground/60 border-b border-border/60 pb-2 flex items-center justify-between">
                      <span>// EHR REAL-TIME API RESPONSE</span>
                      <span className="text-emerald-600 font-bold">200 OK</span>
                    </div>
                    <pre className="text-primary-cta leading-relaxed whitespace-pre-wrap">
                      {JSON.stringify(activeStep.visual.payload, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" aria-label="Demo Call to Action">
        <div className="w-content-width mx-auto">
          <div className="p-8 md:p-12 card rounded text-center flex flex-col items-center gap-6">
            <TextAnimation
              text="Ready to Automate Your Clinic Scheduling?"
              variant="slide-up"
              gradientText={true}
              tag="h2"
              className="text-3xl md:text-5xl font-semibold text-center text-balance"
            />
            <p className="text-foreground/75 text-base md:text-lg max-w-2xl text-center">
              Get custom setup and live EHR integration demo tailored to your medical practice.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button text="Book Custom Demo" href="/contact" variant="primary" />
              <a
                href={BONALABS_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button px-5 py-2.5 text-sm font-semibold rounded flex items-center gap-2 text-foreground"
              >
                <Linkedin className="size-4 text-primary-cta" />
                <span>Visit BonaLabs LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </StyleProvider>
  );
}
