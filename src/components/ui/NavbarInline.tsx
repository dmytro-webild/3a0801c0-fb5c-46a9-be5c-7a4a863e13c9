import Button from "@/components/ui/Button";

interface NavbarInlineProps {
  logo: string;
  logoImageSrc?: string;
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href: string };
}

const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, onClose?: () => void) => {
  if (href.startsWith("#")) {
    e.preventDefault();
    const element = document.getElementById(href.slice(1));
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  onClose?.();
};

const NavbarInline = ({ logo, logoImageSrc, navItems, ctaButton }: NavbarInlineProps) => {
  return (
    <nav data-section="navbar" className="fixed z-1000 top-5 left-1/2 -translate-x-1/2 w-content-width">
      <div className="flex items-center justify-between p-2.5 xl:p-3.5 2xl:p-4 rounded-xl backdrop-blur-md bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 border border-blue-500/30 shadow-xl shadow-blue-950/40">
        <a href="/" className="pl-2 flex items-center gap-3 text-xl font-semibold text-white transition-opacity hover:opacity-95">
          {logoImageSrc ? (
            <div className="bg-white/10 backdrop-blur-xs p-1.5 rounded-lg border border-white/20 shadow-sm flex items-center justify-center">
              <img src={logoImageSrc} alt={logo} className="h-10 md:h-12 xl:h-13 w-auto object-contain" />
            </div>
          ) : (
            <span className="text-2xl font-bold tracking-tight text-white">{logo}</span>
          )}
        </a>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="relative text-base text-blue-100 hover:text-white transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-white after:scale-x-0 after:origin-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-left font-medium"
            >
              {item.name}
            </a>
          ))}
        </div>

        <Button text={ctaButton.text} href={ctaButton.href} variant="primary" animate={false} />
      </div>
    </nav>
  );
};

export default NavbarInline;
