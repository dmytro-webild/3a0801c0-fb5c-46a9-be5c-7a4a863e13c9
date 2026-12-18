import Button from "@/components/ui/Button";
import { useButtonClick } from "@/hooks/useButtonClick";
import { Linkedin } from "lucide-react";

const BONALABS_LINKEDIN = "https://www.linkedin.com/company/bonalabs";

interface NavbarInlineProps {
  logo: string;
  logoImageSrc?: string;
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href: string };
}

const NavLink = ({ name, href }: { name: string; href: string }) => {
  const handleClick = useButtonClick(href);

  return (
    <a
      href={href}
      onClick={handleClick}
      className="relative text-sm xl:text-base text-blue-100 hover:text-white transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-white after:scale-x-0 after:origin-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-left font-medium"
    >
      {name}
    </a>
  );
};

const NavbarInline = ({ logo, logoImageSrc, navItems, ctaButton }: NavbarInlineProps) => {
  const handleLogoClick = useButtonClick("/");
  const handleLinkedinClick = useButtonClick(BONALABS_LINKEDIN);

  return (
    <nav data-section="navbar" className="fixed z-1000 top-5 left-1/2 -translate-x-1/2 w-content-width">
      <div className="flex items-center justify-between p-2.5 xl:p-3.5 2xl:p-4 rounded-xl backdrop-blur-md bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 border border-blue-500/30 shadow-xl shadow-blue-950/40">
        <a href="/" onClick={handleLogoClick} className="pl-2 flex items-center gap-3.5 text-xl font-semibold text-white transition-opacity hover:opacity-95 group">
          {logoImageSrc ? (
            <div className="bg-white/15 backdrop-blur-sm p-2 rounded-xl border border-white/30 shadow-md flex items-center justify-center group-hover:scale-105 transition-transform">
              <img src={logoImageSrc} alt={logo} className="h-12 md:h-14 xl:h-16 w-auto object-contain" />
            </div>
          ) : null}
          <span className="text-2xl md:text-3xl font-extrabold tracking-tight text-white drop-shadow-sm">{logo}</span>
        </a>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-5 xl:gap-7">
          {navItems.map((item) => (
            <NavLink key={item.name} name={item.name} href={item.href} />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={BONALABS_LINKEDIN}
            onClick={handleLinkedinClick}
            target="_blank"
            rel="noopener noreferrer"
            title="BonaLabs LinkedIn Profile"
            aria-label="BonaLabs LinkedIn Profile"
            className="p-2 rounded-lg bg-white/10 text-blue-200 hover:text-white hover:bg-blue-500/30 transition-all border border-white/10 flex items-center justify-center"
          >
            <Linkedin className="size-5" />
          </a>
          <Button text={ctaButton.text} href={ctaButton.href} variant="primary" animate={false} />
        </div>
      </div>
    </nav>
  );
};

export default NavbarInline;
