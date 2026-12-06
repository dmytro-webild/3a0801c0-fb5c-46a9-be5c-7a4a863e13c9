import { Outlet } from 'react-router-dom';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import NavbarInline from "@/components/ui/NavbarInline";
import FooterSimpleReveal from "@/components/sections/footer/FooterSimpleReveal";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarInline
        logo="Bona Labs"
        logoImageSrc="https://storage.googleapis.com/webild/users/user_3N5hrMw571SZPYsZNsw2FvgCAq1/uploaded-1796568446451-cyxlnstz.png"
        navItems={[
          { name: "Features", href: "#features" },
          { name: "Pricing", href: "#pricing" },
          { name: "Testimonials", href: "#testimonials" },
          { name: "Contact", href: "#contact" },
        ]}
        ctaButton={{ text: "Get Started", href: "#pricing" }}
      />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleReveal
        brand="Bona Labs"
        logoImageSrc="https://storage.googleapis.com/webild/users/user_3N5hrMw571SZPYsZNsw2FvgCAq1/uploaded-1796568446451-cyxlnstz.png"
        columns={[
          {
            title: "Product",
            items: [
              { label: "Features", href: "#features" },
              { label: "Pricing", href: "#pricing" },
              { label: "Changelog", href: "#" },
              { label: "Roadmap", href: "#" },
            ],
          },
          {
            title: "Company",
            items: [
              { label: "About", href: "#" },
              { label: "Blog", href: "#" },
              { label: "Careers", href: "#" },
              { label: "Press", href: "#" },
            ],
          },
          {
            title: "Resources",
            items: [
              { label: "Documentation", href: "#" },
              { label: "API Reference", href: "#" },
              { label: "Guides", href: "#" },
              { label: "Support", href: "#" },
            ],
          },
          {
            title: "Legal",
            items: [
              { label: "Privacy", href: "#" },
              { label: "Terms", href: "#" },
              { label: "Security", href: "#" },
            ],
          },
        ]}
        copyright="© 2026 Bona Labs. All rights reserved."
        links={[{ label: "Privacy Policy" }, { label: "Terms of Service" }]}
      />
    </StyleProvider>
  );
}
