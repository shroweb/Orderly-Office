import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { SiInstagram, SiFacebook } from "react-icons/si";
import { content } from "@/data/content";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/services", label: "Services" },
    { href: "/about", label: "About Amanda" },
    { href: "/pricing", label: "Pricing" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground">
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-serif text-xl md:text-2xl font-medium tracking-tight text-primary">
              Orderly
            </span>
            <span className="font-serif text-xl md:text-2xl font-medium text-foreground group-hover:text-primary transition-colors">
              Office & Home
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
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
            <Link
              href="/contact"
              className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Book a Session
            </Link>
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

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border py-4 shadow-lg flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-6 py-4 text-base font-medium border-b border-border/50 hover:bg-muted/50 ${
                  location.startsWith(link.href) ? "text-primary" : "text-foreground"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-24 md:pt-28">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground pt-16 pb-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <Link href="/" className="font-serif text-2xl font-medium tracking-tight mb-4 inline-block">
                <span className="text-primary">Orderly</span> Office & Home
              </Link>
              <p className="text-muted-foreground mb-6 max-w-sm">
                A personal trainer for clutter. Helping you restore calm order to your home and office in South Manchester and Cheshire.
              </p>
              <div className="flex gap-4">
                <a href={content.social.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
                  <SiInstagram className="w-5 h-5" />
                </a>
                <a href={content.social.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook">
                  <SiFacebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg font-medium mb-4">Contact</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href={`tel:${content.phone.replace(/\s/g, '')}`} className="hover:text-primary transition-colors">{content.phone}</a></li>
                <li><a href={`mailto:${content.email}`} className="hover:text-primary transition-colors">{content.email}</a></li>
                <li>{content.location}</li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-medium mb-4">Credentials</h3>
              <p className="text-muted-foreground mb-4">
                Accredited member of APDO (Association of Professional Declutterers and Organisers) since 2012.
              </p>
              <p className="text-sm text-muted-foreground">
                Fully insured, ICO registered, and Enhanced DBS checked for your peace of mind.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} {content.businessName}. All rights reserved.</p>
            <div className="mt-4 md:mt-0 space-x-4">
              <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
