import { useState } from "react";
import Button from "@/components/ui/Button";
import { useButtonClick } from "@/hooks/useButtonClick";
import { Linkedin, Menu, X } from "lucide-react";

const BONALABS_LINKEDIN = "https://www.linkedin.com/company/bonalabs";

interface NavbarInlineProps {
  logo: string;
  logoImageSrc?: string;
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href: string };
}

const NavLink = ({ name, href, onClick }: { name: string; href: string; onClick?: () => void }) => {
  const handleClick = useButtonClick(href, onClick);

  return (
    <a
      href={href}
      onClick={handleClick}
      className="text-sm xl:text-base text-foreground/80 hover:text-primary-cta font-semibold transition-colors py-1.5 px-1"
    >
      {name}
    </a>
  );
};

const NavbarInline = ({ logo, logoImageSrc, navItems, ctaButton }: NavbarInlineProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const handleLogoClick = useButtonClick("/");
  const handleLinkedinClick = useButtonClick(BONALABS_LINKEDIN);

  return (
    <header className="fixed z-50 top-4 md:top-6 left-1/2 -translate-x-1/2 w-content-width">
      <nav
        data-section="navbar"
        aria-label="Main Navigation"
        className="relative flex items-center justify-between px-5 py-3 md:px-7 md:py-3.5 rounded-2xl bg-card/90 backdrop-blur-xl border border-foreground/10 shadow-lg shadow-foreground/5 text-foreground transition-all duration-200"
      >
        {/* Logo Section */}
        <a
          href="/"
          onClick={handleLogoClick}
          aria-label={logo}
          className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-cta rounded-xl py-0.5"
        >
          {logoImageSrc ? (
            <img
              src={logoImageSrc}
              alt={logo}
              className="h-10 sm:h-12 md:h-14 lg:h-16 max-h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          ) : (
            <span className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
              {logo}
            </span>
          )}
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6 xl:gap-8">
          {navItems.map((item) => (
            <NavLink key={item.name} name={item.name} href={item.href} />
          ))}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={BONALABS_LINKEDIN}
            onClick={handleLinkedinClick}
            target="_blank"
            rel="noopener noreferrer"
            title="BonaLabs LinkedIn Profile"
            aria-label="BonaLabs LinkedIn Profile"
            className="p-2.5 rounded-xl bg-foreground/5 text-foreground/80 hover:text-primary-cta hover:bg-primary-cta/10 transition-all border border-foreground/10 flex items-center justify-center shrink-0"
          >
            <Linkedin className="size-5" />
          </a>
          <Button text={ctaButton.text} href={ctaButton.href} variant="primary" animate={false} />
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden p-2.5 rounded-xl bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors border border-foreground/10"
        >
          {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-5 rounded-2xl bg-card/95 backdrop-blur-xl border border-foreground/10 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                name={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
              />
            ))}
          </div>
          <div className="pt-3 border-t border-foreground/10 flex items-center justify-between gap-3">
            <a
              href={BONALABS_LINKEDIN}
              onClick={handleLinkedinClick}
              target="_blank"
              rel="noopener noreferrer"
              title="BonaLabs LinkedIn Profile"
              aria-label="BonaLabs LinkedIn Profile"
              className="p-2.5 rounded-xl bg-foreground/5 text-foreground/80 hover:text-primary-cta hover:bg-primary-cta/10 transition-all border border-foreground/10 flex items-center justify-center"
            >
              <Linkedin className="size-5" />
            </a>
            <Button text={ctaButton.text} href={ctaButton.href} variant="primary" animate={false} />
          </div>
        </div>
      )}
    </header>
  );
};

export default NavbarInline;
