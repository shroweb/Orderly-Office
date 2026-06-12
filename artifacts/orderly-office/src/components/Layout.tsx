import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SiInstagram, SiFacebook } from "react-icons/si";
import { content, images } from "@/data/content";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 1. Close mobile menu on route change
  useEffect(() => { setMobileMenuOpen(false); }, [location]);

  const navLinks = [
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/pricing", label: "Pricing" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground">

      {/* 2. Header — always border-b, tighter on scroll */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 bg-background border-b border-border ${
          isScrolled ? "py-3 shadow-sm" : "py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            {/* 3. Logo: mix-blend-multiply removes white box */}
            <img src={images.logo} alt="Orderly Office and Home" className="h-12 w-auto object-contain mix-blend-multiply" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.startsWith(link.href) ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {/* 4. CTA links to discovery call, not contact */}
            <a
              href={content.discoveryCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#FF8200] to-[#E91E63] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Book free call
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* 5. Mobile nav — includes phone + CTA */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-6 py-4 text-base font-medium border-b border-border/50 hover:bg-muted/50 ${
                  location.startsWith(link.href) ? "text-primary" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-6 py-4 flex flex-col gap-3">
              <a
                href={content.discoveryCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-[#FF8200] to-[#E91E63] text-white py-3 rounded-full text-sm font-medium text-center"
              >
                Book free discovery call
              </a>
              <a href={`tel:${content.phone.replace(/\s/g, "")}`} className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" /> {content.phone}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-[73px] md:pt-[81px]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-[#085041] to-[#04342B] text-white pt-16 pb-8 border-t border-[#FF8200]/35">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <Link href="/" className="inline-block mb-4 font-serif text-2xl leading-tight text-white">
                <span>Orderly </span>
                <span className="text-[#FF8200]">Office</span>
                <br />
                <span>and </span>
                <span className="text-[#E91E63]">Home</span>
              </Link>
              <p className="text-white/70 mb-6 max-w-sm text-sm leading-relaxed">
                A personal trainer for clutter. Helping you restore calm order to your home and office in South Manchester and Cheshire.
              </p>
              <div className="flex gap-4">
                <a href={content.social.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#FFB05C] transition-colors" aria-label="Instagram">
                  <SiInstagram className="w-5 h-5" />
                </a>
                <a href={content.social.facebook} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#FFB05C] transition-colors" aria-label="Facebook">
                  <SiFacebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-base font-medium mb-4 text-white">Contact</h3>
              <ul className="space-y-3 text-white/70 text-sm">
                <li>
                  <a href={`tel:${content.phone.replace(/\s/g, "")}`} className="hover:text-[#FFB05C] transition-colors flex items-center gap-2">
                    {content.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${content.email}`} className="hover:text-[#FFB05C] transition-colors break-all">
                    {content.email}
                  </a>
                </li>
                <li className="text-white/70">{content.location}</li>
              </ul>
              {/* 7. Discovery call link in footer */}
              <a
                href={content.discoveryCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-5 text-sm font-medium text-[#FFB05C] hover:text-white transition-colors underline underline-offset-4 decoration-[#FFB05C]/40"
              >
                Book a free discovery call →
              </a>
            </div>

            <div>
              <h3 className="font-serif text-base font-medium mb-4 text-white">Credentials</h3>
              {/* 8. Credentials as a clean list */}
              <ul className="space-y-2 text-sm text-white/70">
                {content.credentials.slice(0, 5).map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#FFB05C] mt-0.5">✓</span>
                    {c}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="inline-block mt-4 text-sm text-[#FFB05C] hover:text-white transition-colors underline underline-offset-4 decoration-[#FFB05C]/40">
                View all credentials →
              </Link>
            </div>
          </div>

          {/* 9. Footer bottom — cleaner layout */}
          <div className="pt-6 border-t border-white/10 text-xs text-white/55 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} {content.businessName}. All rights reserved.</p>
            <div className="flex gap-5">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
