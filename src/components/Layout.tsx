import { Outlet } from 'react-router-dom';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import NavbarInline from "@/components/ui/NavbarInline";
import FooterSimpleReveal from "@/components/sections/footer/FooterSimpleReveal";
import CookieConsent from "@/components/ui/CookieConsent";

const BONALABS_LINKEDIN = "https://www.linkedin.com/company/bonalabs";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="arrow" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarInline
        logo="Bona Labs"
        logoImageSrc="https://storage.googleapis.com/webild/users/user_3N5hrMw571SZPYsZNsw2FvgCAq1/uploaded-1796568446451-cyxlnstz.png"
        navItems={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/#features" },
          { name: "Workflow Demo", href: "/demo" },
          { name: "About Us", href: "/about" },
          { name: "Contact Us", href: "/contact" },
        ]}
        ctaButton={{ text: "Book Info & Demo", href: "/contact" }}
      />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleReveal
        brand="Bona Labs"
        logoImageSrc="https://storage.googleapis.com/webild/users/user_3N5hrMw571SZPYsZNsw2FvgCAq1/uploaded-1796568446451-cyxlnstz.png"
        columns={[
          {
            title: "Solutions",
            items: [
              { label: "Patient Appointments", href: "/#features" },
              { label: "Doctor Calendar Sync", href: "/#features" },
              { label: "Instant Rescheduling", href: "/#features" },
              { label: "EHR Integration", href: "/demo" },
            ],
          },
          {
            title: "Company",
            items: [
              { label: "About Bona Labs", href: "/about" },
              { label: "Workflow Demo", href: "/demo" },
              { label: "LinkedIn Profile", href: BONALABS_LINKEDIN },
              { label: "Contact Us", href: "/contact" },
            ],
          },
          {
            title: "Contact & Support",
            items: [
              { label: "info@thebonalabs.com", href: "mailto:info@thebonalabs.com" },
              { label: "Contact Us Form", href: "/contact" },
              { label: "AI Workflow Demo", href: "/demo" },
              { label: "BonaLabs LinkedIn", href: BONALABS_LINKEDIN },
            ],
          },
          {
            title: "Legal",
            items: [
              { label: "Terms & Conditions", href: "/terms" },
              { label: "HIPAA Compliance", href: "/terms" },
              { label: "Privacy Policy", href: "/terms" },
            ],
          },
        ]}
        copyright="© 2026 Bona Labs. All rights reserved."
        links={[
          { label: "About Us", href: "/about" },
          { label: "Workflow Demo", href: "/demo" },
          { label: "Contact Us", href: "/contact" },
          { label: "Terms & Conditions", href: "/terms" },
          { label: "LinkedIn", href: BONALABS_LINKEDIN },
        ]}
      />
      <CookieConsent />
    </StyleProvider>
  );
}
