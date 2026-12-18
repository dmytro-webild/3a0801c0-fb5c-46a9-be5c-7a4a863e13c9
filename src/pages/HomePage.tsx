import { Bot, Calendar, Clock, ShieldCheck, RefreshCw, User, Stethoscope } from "lucide-react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroCenteredLogos from "@/components/sections/hero/HeroCenteredLogos";
import FeaturesBento from "@/components/sections/features/FeaturesBento";
import FeaturesIconCards from "@/components/sections/features/FeaturesIconCards";
import TestimonialTrustCard from "@/components/sections/testimonial/TestimonialTrustCard";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";

export default function HomePage() {
  return (
    <StyleProvider siteBackground="none" heroBackground="aurora" buttonVariant="arrow">
      <SiteBackgroundSlot />

      <div id="hero" data-section="hero">
        <HeroCenteredLogos
          textAnimation="slide-up"
          avatarsSrc={[
            "https://storage.googleapis.com/webild/default/templates/luxury-travel-agency/testimonial/testimonial1.webp",
            "https://storage.googleapis.com/webild/default/templates/skincare/image5.avif",
            "https://storage.googleapis.com/webild/default/templates/skincare/image7.avif",
            "https://storage.googleapis.com/webild/default/templates/skincare/image8.avif",
          ]}
          avatarText="Trusted by 500+ clinics & medical practices"
          title="AI Agents for Healthcare Administrative Work"
          description="Automate patient appointments, doctor calendar booking, instant rescheduling, and administrative workflows with intelligent AI agents built for modern practices."
          primaryButton={{ text: "Book Info & Demo", href: "/demo" }}
          secondaryButton={{ text: "Explore Features", href: "#features" }}
          names={["Epic Systems", "Cerner", "AthenaHealth", "eClinicalWorks", "Allscripts", "Google Calendar", "Outlook Medical"]}
          imageSrc="https://img.b2bpic.net/free-photo/medical-assistant-examines-patient-back-muscles-with-physical-touch-technique_482257-122748.jpg"
        />
      </div>

      <div id="features" data-section="features">
        <FeaturesBento
          textAnimation="slide-up"
          tag="Healthcare Automation"
          title="Simplify Patient & Doctor Workflows"
          description="Intelligent AI agents designed to streamline healthcare administration, eliminate scheduling bottlenecks, and minimize no-shows."
          features={[
            {
              title: "Patient Appointment Booking",
              description: "24/7 conversational AI agents handle inbound appointment requests, insurance verification, and automated confirmations.",
              bentoComponent: "chat-marquee",
              aiIcon: Bot,
              userIcon: User,
              exchanges: [
                {
                  userMessage: "I need to schedule an appointment with Dr. Miller for next Tuesday.",
                  aiResponse: "Dr. Miller has open slots at 9:30 AM and 2:00 PM on Tuesday. Which time works best for you?",
                },
                {
                  userMessage: "9:30 AM works well for me.",
                  aiResponse: "Great! Your appointment with Dr. Miller is confirmed for Tuesday at 9:30 AM. A calendar invite and SMS confirmation have been sent.",
                },
                {
                  userMessage: "Can I reschedule my appointment on Thursday?",
                  aiResponse: "Sure! I can move your Thursday appointment to Friday at 11:00 AM or 3:15 PM.",
                },
              ],
              placeholder: "Ask Bona AI Agent to schedule or reschedule...",
            },
            {
              title: "Doctor Calendar & Shift Sync",
              description: "Real-time synchronization with physician schedules, EHR systems, and clinic availability.",
              bentoComponent: "info-card-marquee",
              infoCards: [
                { icon: Clock, label: "Booking Speed", value: "< 30s" },
                { icon: Calendar, label: "Calendar Sync", value: "Real-time" },
                { icon: ShieldCheck, label: "HIPAA Compliant", value: "100%" },
              ],
            },
            {
              title: "Automated Rescheduling & Reminders",
              description: "Proactive SMS and voice agents manage cancellation requests and fill empty calendar slots automatically.",
              bentoComponent: "orbiting-icons",
              centerIcon: Bot,
              orbitIcons: [Calendar, Clock, RefreshCw],
            },
          ]}
        />
      </div>

      <div data-section="features-icon">
        <FeaturesIconCards
          textAnimation="slide-up"
          tag="Why Bona Labs"
          title="Purpose-Built for Healthcare Administration"
          description="Specialized AI capabilities that handle complex medical scheduling and practice administration."
          features={[
            {
              icon: Calendar,
              title: "Doctor Calendar Booking",
              description: "Intelligent slot matching based on appointment types, physician preferences, and practice rules.",
            },
            {
              icon: RefreshCw,
              title: "Instant Rescheduling",
              description: "Empower patients to reschedule or cancel appointments 24/7 via AI chat or SMS without staff delay.",
            },
            {
              icon: ShieldCheck,
              title: "HIPAA-Compliant Security",
              description: "Bank-grade encryption and strict privacy protocols protecting patient data at every touchpoint.",
            },
            {
              icon: Stethoscope,
              title: "Seamless EHR Integration",
              description: "Native interoperability with leading healthcare EHR and practice management systems.",
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialTrustCard
          textAnimation="slide-up"
          quote="Bona Labs' AI agents transformed our clinic's operations. Patient scheduling phone calls dropped by 75%, and doctor calendar booking is now completely automated."
          rating={5}
          author="Dr. Sarah Chen, Chief Medical Officer at Apex Health"
          avatars={[
            { name: "Dr. Sarah Chen", imageSrc: "https://img.b2bpic.net/free-photo/doctor-with-stethoscope-tablet_23-2148168370.jpg?_wi=1" },
            { name: "User 2", imageSrc: "https://img.b2bpic.net/free-photo/portrait-professional-medic-holding-smartphone-texting-showing-green-screen-mockup-design-camera-studio-doctor-hospital-uniform-using-touchscreen-device-presenting-copy-space_482257-42211.jpg" },
            { name: "User 3", imageSrc: "https://img.b2bpic.net/free-photo/doctor-using-tablet-thinking_23-2147896140.jpg" },
            { name: "User 4", imageSrc: "https://img.b2bpic.net/free-photo/asian-female-doctor-talking-mobile-phone-office-looking-records_1098-20346.jpg" },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          textAnimation="slide-up"
          tag="Contact Us"
          title="Book Info & Schedule a Demo"
          description="Get in touch with the Bona Labs team to learn how our AI agents can automate calendar booking and patient scheduling for your practice."
          buttonText="Submit Request"
          imageSrc="https://img.b2bpic.net/free-photo/doctor-with-stethoscope-tablet_23-2148168370.jpg?_wi=2"
          inputs={[
            { name: "fullName", type: "text", placeholder: "Dr. Jane Smith", label: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "", label: "Work Email", required: true },
            { name: "practiceName", type: "text", placeholder: "Apex Health Partners", label: "Clinic / Practice Name", required: true },
            { name: "phone", type: "tel", placeholder: "+1 (555) 000-0000", label: "Phone Number", required: false },
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your practice's scheduling needs or questions...",
            label: "How can we help?",
            rows: 4,
            required: false,
          }}
        />
      </div>
    </StyleProvider>
  );
}
