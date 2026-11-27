import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
  Minus,
  UserRoundCheck,
  Wallet,
  Handshake,
  Headphones,
  ClipboardList,
  Megaphone,
  Calculator,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/recruitment";
import { FinalCTA } from "./site-shell";
import city from "@/assets/philippines-city.asset.json";
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="site-width">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </section>
  );
}
export function FAQList({ limit }: { limit?: number }) {
  const [expanded, setExpanded] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {faqs.slice(0, limit).map(([q, a], i) => (
        <div key={q} className="faq-item">
          <Button
            variant="ghost"
            className="faq-question hover:bg-transparent"
            aria-expanded={expanded === i}
            aria-controls={`faq-${i}`}
            onClick={() => setExpanded(expanded === i ? null : i)}
          >
            {q}
            {expanded === i ? <Minus className="text-primary" /> : <Plus />}
          </Button>
          {expanded === i && (
            <p className="faq-answer" id={`faq-${i}`}>
              {a}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
const roles = [
  {
    name: "Virtual assistance",
    copy: "Inbox, calendar and day-to-day support. More space to focus.",
    icon: ClipboardList,
  },
  {
    name: "Customer support",
    copy: "Thoughtful, reliable support that puts your customers first.",
    icon: Headphones,
  },
  {
    name: "Marketing & social",
    copy: "Content, campaigns and social media that keep you moving.",
    icon: Megaphone,
  },
  {
    name: "Bookkeeping support",
    copy: "Organised records and practical support for your finances.",
    icon: Calculator,
  },
];
const steps = [
  ["Tell us what you need", "Share your role, requirements and what a great fit looks like."],
  ["We find your shortlist", "We source and screen relevant professionals, with a human touch."],
  [
    "Meet your candidates",
    "Interview your shortlist and choose the person who fits your business.",
  ],
  ["Work together, directly", "Engage and pay your chosen candidate directly. Simple as that."],
];
export function Roles() {
  return (
    <div className="role-grid">
      {roles.map((r) => (
        <Link to="/for-businesses" key={r.name} className="role-card">
          <div className="role-icon">
            <r.icon className="size-21" size={21} strokeWidth={1.5} />
          </div>
          <h3 className="flex items-center justify-between gap-2">
            {r.name}
            <ArrowUpRight className="size-4 text-muted-foreground" />
          </h3>
          <p>{r.copy}</p>
        </Link>
      ))}
    </div>
  );
}
export function Steps() {
  return (
    <div className="steps">
      {steps.map(([title, copy], i) => (
        <div className="step" key={title}>
          <div className="step-number">
            <span>0{i + 1}</span>
            <ArrowRight className="size-4" />
          </div>
          <h3>{title}</h3>
          <p>{copy}</p>
        </div>
      ))}
    </div>
  );
}
export function PricingBand() {
  return (
    <section className="pricing-band">
      <div className="site-width pricing-inner">
        <div>
          <span className="eyebrow">A simpler way to recruit</span>
          <h2>
            One successful placement.
            <br />
            One simple fee.
          </h2>
          <p>
            No complicated contracts for ongoing staffing. No monthly recruitment subscriptions.
            Just the right introduction.
          </p>
        </div>
        <div>
          <div className="price-line">
            <span className="price-value">£299</span>
            <span className="price-detail">
              One-off successful
              <br />
              placement fee
            </span>
          </div>
          <div className="price-features">
            <span>
              <Check className="size-3" /> No upfront enquiry fee
            </span>
            <span>
              <Check className="size-3" /> No monthly fees
            </span>
          </div>
          <Button asChild variant="secondary" className="h-11 px-5">
            <Link to="/for-businesses">
              Let’s find your person <ArrowUpRight />
            </Link>
          </Button>
          <p className="mt-4 text-xs">
            Payable when a placement is agreed under our{" "}
            <Link to="/client-terms" className="underline">
              client terms
            </Link>
            . You engage and pay the candidate directly.
          </p>
        </div>
      </div>
    </section>
  );
}
export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="site-width">
          <div className="hero-badge">
            <span className="status-dot" /> UK businesses. Filipino talent. A better connection.
          </div>
          <h1 className="hero-title">
            The right <span>remote talent.</span>
            <br />
            Without the headache.
          </h1>
          <p className="hero-copy">
            Great people are closer than you think. We connect UK businesses with experienced remote
            professionals in the Philippines — sourced, screened and ready to meet you.
          </p>
          <div className="hero-actions">
            <Button asChild className="h-12 px-6">
              <Link to="/for-businesses">
                Find your remote employee <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 px-6">
              <Link to="/for-virtual-assistants">
                I’m a virtual assistant <ArrowRight />
              </Link>
            </Button>
          </div>
          <p className="hero-note">
            <Check className="size-3 text-primary" /> One-off £299 placement fee. No monthly fees.
            No surprises.
          </p>
          <div className="hero-proof">
            <div className="proof-item">
              <UserRoundCheck />
              <span>Human-screened, thoughtfully matched</span>
            </div>
            <div className="proof-item">
              <Wallet />
              <span>One placement. One transparent fee.</span>
            </div>
            <div className="proof-item">
              <Handshake />
              <span>Your people. Your direct relationship.</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="site-width">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Make room for what matters</span>
              <h2>
                A helping hand.
                <br />A stronger business.
              </h2>
            </div>
            <p className="section-copy">
              From everyday admin to customer care, find the support you need to do more of what you
              do best.
            </p>
          </div>
          <Roles />
        </div>
      </section>
      <section className="section section-soft">
        <div className="site-width">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Recruitment, without the runaround</span>
              <h2>From “we need help” to “welcome aboard”.</h2>
            </div>
            <Button asChild variant="link" className="p-0">
              <Link to="/how-it-works">
                See how it works <ArrowRight />
              </Link>
            </Button>
          </div>
          <Steps />
        </div>
      </section>
      <PricingBand />
      <section className="section">
        <div className="site-width candidate-section">
          <div className="candidate-photo">
            <img
              src={city.url}
              alt="Coastal landscape in Palawan, Philippines"
              className="candidate-image"
              loading="lazy"
            />
            <span className="photo-caption">
              <MapPin className="size-3 text-primary" /> Talent without borders · Philippines
            </span>
          </div>
          <div>
            <span className="eyebrow">For remote professionals</span>
            <h2>
              Your skills.
              <br />
              Your next opportunity.
            </h2>
            <p className="section-copy">
              Bring your experience. Find a business that values it. Connect with UK businesses
              looking for talented virtual assistants and remote professionals like you.
            </p>
            <p className="mt-5 flex items-center gap-2 text-xs font-semibold">
              <ShieldCheck className="size-4 text-primary" /> Free to register. Always free for
              candidates.
            </p>
            <Button asChild variant="outline" className="mt-7 h-11">
              <Link to="/register">
                Register as a virtual assistant <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="site-width">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A little more clarity</span>
              <h2>Good questions. Straight answers.</h2>
            </div>
            <Button asChild variant="link">
              <Link to="/faq">
                All frequently asked questions <ArrowRight />
              </Link>
            </Button>
          </div>
          <FAQList limit={5} />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function CandidatePage() {
  return (
    <>
      <PageIntro eyebrow="For virtual assistants" title="Your next remote opportunity starts here.">
        Your experience deserves the right opportunity. Connect with UK businesses seeking skilled
        remote support, with no registration or introduction fees.
      </PageIntro>
      <section className="section">
        <div className="site-width candidate-section">
          <div>
            <span className="eyebrow">Your career. Your choice.</span>
            <h2>Make your skills go further.</h2>
            <p className="section-copy">
              We introduce suitable opportunities based on your skills and experience. You choose
              whether to pursue them, interview directly and agree your own working arrangements.
            </p>
            <ul className="check-list">
              {[
                "Free registration and introductions. No candidate fees.",
                "You decide which opportunities are right for you.",
                "The business engages and pays you directly.",
                "Your profile is private, not a public listing.",
                "Your information is shared only with appropriate consent.",
              ].map((t) => (
                <li key={t}>
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
            <Button asChild className="h-12">
              <Link to="/register">
                Register as a virtual assistant <ArrowUpRight />
              </Link>
            </Button>
            <p className="mt-4 text-xs text-muted-foreground">
              Already registered?{" "}
              <Link to="/auth" className="text-primary underline">
                Sign in to your account
              </Link>
            </p>
          </div>
          <div className="candidate-photo">
            <img
              src={city.url}
              alt="Limestone cliffs and sea in Palawan, Philippines"
              className="candidate-image"
            />
            <span className="photo-caption">
              <MapPin className="size-3" /> Philippines
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
