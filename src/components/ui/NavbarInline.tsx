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
      className="text-xs lg:text-sm text-white/90 hover:text-white font-semibold transition-colors py-1.5 px-3 rounded-xl hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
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
    <header className="fixed z-50 top-3 md:top-4 left-1/2 -translate-x-1/2 w-content-width">
      <nav
        data-section="navbar"
        aria-label="Main Navigation"
        className="relative flex items-center justify-between px-3.5 py-1.5 md:px-5 md:py-2 rounded-2xl bg-gradient-to-r from-[#0a2353] via-[#15479c] to-[#0c2b64] backdrop-blur-xl border border-white/20 shadow-lg shadow-blue-950/20 text-white transition-all duration-200"
      >
        {/* Logo Section */}
        <a
          href="/"
          onClick={handleLogoClick}
          aria-label={logo}
          className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-xl"
        >
          {logoImageSrc ? (
            <div className="bg-white/95 px-3 py-1.5 rounded-xl shadow-xs border border-white/40 flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.02]">
              <img
                src={logoImageSrc}
                alt={logo}
                className="h-6 sm:h-7 md:h-7.5 w-auto object-contain drop-shadow-2xs"
              />
            </div>
          ) : (
            <span className="text-lg md:text-xl font-extrabold tracking-tight text-white px-2">
              {logo}
            </span>
          )}
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1.5 lg:gap-3">
          {navItems.map((item) => (
            <NavLink key={item.name} name={item.name} href={item.href} />
          ))}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={BONALABS_LINKEDIN}
            onClick={handleLinkedinClick}
            target="_blank"
            rel="noopener noreferrer"
            title="BonaLabs LinkedIn Profile"
            aria-label="BonaLabs LinkedIn Profile"
            className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all border border-white/20 flex items-center justify-center shrink-0"
          >
            <Linkedin className="size-4" />
          </a>
          <Button text={ctaButton.text} href={ctaButton.href} variant="secondary" animate={false} className="!h-8.5 !px-3.5 !text-xs md:!text-sm" />
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors border border-white/20"
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-4 rounded-2xl bg-gradient-to-b from-[#0a2353] to-[#15479c] backdrop-blur-xl border border-white/20 shadow-2xl flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200 text-white">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                name={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
              />
            ))}
          </div>
          <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-3">
            <a
              href={BONALABS_LINKEDIN}
              onClick={handleLinkedinClick}
              target="_blank"
              rel="noopener noreferrer"
              title="BonaLabs LinkedIn Profile"
              aria-label="BonaLabs LinkedIn Profile"
              className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all border border-white/20 flex items-center justify-center"
            >
              <Linkedin className="size-5" />
            </a>
            <Button text={ctaButton.text} href={ctaButton.href} variant="secondary" animate={false} className="!h-9 !px-4 !text-xs" />
          </div>
        </div>
      )}
    </header>
  );
};

export default NavbarInline;
