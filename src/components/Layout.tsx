import { Outlet } from 'react-router-dom';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import NavbarInline from "@/components/ui/NavbarInline";
import FooterSimpleReveal from "@/components/sections/footer/FooterSimpleReveal";
import CookieConsent from "@/components/ui/CookieConsent";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="arrow" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarInline
        logo="Bona Labs"
        logoImageSrc="https://storage.googleapis.com/webild/users/user_3N5hrMw571SZPYsZNsw2FvgCAq1/uploaded-1796568446451-cyxlnstz.png"
        navItems={[
          { name: "Features", href: "#features" },
          { name: "Testimonials", href: "#testimonials" },
          { name: "Contact", href: "#contact" },
        ]}
        ctaButton={{ text: "Book Info & Demo", href: "#contact" }}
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
              { label: "Patient Appointments", href: "#features" },
              { label: "Doctor Calendar Booking", href: "#features" },
              { label: "Appointment Rescheduling", href: "#features" },
              { label: "EHR Integration", href: "#features" },
            ],
          },
          {
            title: "Company",
            items: [
              { label: "About Bona Labs", href: "#" },
              { label: "Clinical Advisors", href: "#" },
              { label: "Careers", href: "#" },
              { label: "News", href: "#" },
            ],
          },
          {
            title: "Resources",
            items: [
              { label: "Documentation", href: "#" },
              { label: "HIPAA Security", href: "#" },
              { label: "Case Studies", href: "#" },
              { label: "Support", href: "#" },
            ],
          },
          {
            title: "Legal",
            items: [
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "#" },
              { label: "HIPAA Compliance", href: "#" },
            ],
          },
        ]}
        copyright="© 2026 Bona Labs. All rights reserved."
        links={[{ label: "Privacy Policy" }, { label: "Terms of Service" }]}
      />
      <CookieConsent />
    </StyleProvider>
  );
}
