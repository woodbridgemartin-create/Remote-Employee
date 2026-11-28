import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/company";
const navigation = [
  { to: "/for-businesses", label: "For businesses" },
  { to: "/for-virtual-assistants", label: "For virtual assistants" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/employer-guide", label: "Employer guide" },
] as const;
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Remote Employee home">
      <span className="brand-mark" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>
        remote<span className="text-primary">employee</span>
      </span>
    </Link>
  );
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="site-width flex h-full items-center justify-between gap-5">
        <Brand />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map((n) => (
            <Link key={n.to} to={n.to} className="nav-link">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <Link to="/auth" className="nav-link">
            Candidate login
          </Link>
          <Button asChild className="h-10 px-5 text-xs">
            <Link to="/for-businesses">
              Find remote support <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((n) => (
            <Link key={n.to} to={n.to} className="nav-link" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link to="/auth" className="nav-link" onClick={() => setOpen(false)}>
            Candidate login
          </Link>
          <Button asChild>
            <Link to="/for-businesses" onClick={() => setOpen(false)}>
              Find remote support <ArrowUpRight />
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="site-width final-cta-inner">
        <div>
          <h2>Tell us what support you need.</h2>
          <p>Part-time or full-time. Human-led introductions. A one-off £299 placement fee.</p>
        </div>
        <Button asChild className="h-12 px-6">
          <Link to="/for-businesses">
            Find remote support <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-width">
        <div className="footer-top">
          <div className="footer-about">
            <Brand />
            <p>
              Connecting UK businesses with experienced remote professionals in the Philippines.
              Based in South Wales. Working with businesses across the UK.
            </p>
            <a
              className="mt-4 inline-flex text-xs text-primary"
              href="mailto:hello@remoteemployee.co.uk"
            >
              hello@remoteemployee.co.uk <ArrowUpRight className="ml-1 size-3" />
            </a>
          </div>
          <div className="footer-col">
            <h3>Explore</h3>
            <Link to="/for-businesses">For businesses</Link>
            <Link to="/for-virtual-assistants">For virtual assistants</Link>
            <Link to="/how-it-works">How it works</Link>
            <Link to="/about">About us</Link>
            <Link to="/faq">FAQs</Link>
            <Link to="/contact">Contact us</Link>
            <Link to="/employer-guide">Employer guide · 2027</Link>
          </div>
          <div className="footer-col">
            <h3>Legal</h3>
            <Link to="/privacy-policy">Privacy policy</Link>
            <Link to="/cookie-policy">Cookie policy</Link>
            <Link to="/terms-and-conditions">Website terms</Link>
            <Link to="/client-terms">Client terms of business</Link>
            <Link to="/candidate-terms">Candidate terms</Link>
            <Button
              variant="link"
              className="h-auto p-0 text-[11px]"
              onClick={() => window.dispatchEvent(new Event("cookie-preferences"))}
            >
              Cookie preferences
            </Button>
          </div>
          <div className="footer-col">
            <h3>Our standards</h3>
            <Link to="/complaints">Complaints procedure</Link>
            <Link to="/equal-opportunities">Equal opportunities</Link>
            <Link to="/candidate-screening">Candidate screening</Link>
            <Link to="/data-protection">Data protection</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getUTCFullYear()} {company.legalStatement}
          </span>
          <span className="flex items-center gap-2">
            <Globe2 className="size-3" /> South Wales · Across the UK
          </span>
        </div>
      </div>
    </footer>
  );
}
export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try {
      setVisible(!localStorage.getItem("remoteemployee-cookie-choice"));
    } catch {
      setVisible(true);
    }
    const show = () => setVisible(true);
    window.addEventListener("cookie-preferences", show);
    return () => window.removeEventListener("cookie-preferences", show);
  }, []);
  function save(choice: string) {
    try {
      localStorage.setItem(
        "remoteemployee-cookie-choice",
        JSON.stringify({ choice, version: 1, date: new Date().toISOString() }),
      );
      setVisible(false);
    } catch {
      setVisible(false);
    }
  }
  if (!visible) return null;
  return (
    <aside className="cookie-banner" aria-label="Cookie preferences">
      <h3>Your privacy, your choice.</h3>
      <p>
        We use essential storage to keep the website working and remember your choice. No optional
        analytics or advertising cookies are currently installed. Read our{" "}
        <Link to="/cookie-policy" className="text-primary underline">
          cookie policy
        </Link>
        .
      </p>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => save("necessary")}>
          Essential only
        </Button>
        <Button size="sm" variant="outline" onClick={() => save("all")}>
          Accept all
        </Button>
        <Button
          size="sm"
          variant="ghost"
          aria-label="Close using essential cookies only"
          onClick={() => save("necessary")}
        >
          <X />
        </Button>
      </div>
    </aside>
  );
}
