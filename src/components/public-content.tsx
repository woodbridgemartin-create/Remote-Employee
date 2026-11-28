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
  ShoppingBag,
  BriefcaseBusiness,
  Settings2,
  Calculator,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/recruitment";
import { FinalCTA } from "./site-shell";
import workspace from "@/assets/professional-workspace.asset.json";
import collaboration from "@/assets/professional-collaboration.asset.json";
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
    name: "Administration & virtual assistance",
    copy: "Inbox and diary management, data entry, document preparation and general administration.",
    icon: ClipboardList,
  },
  {
    name: "Customer support",
    copy: "Email enquiries, live chat, order support and day-to-day customer communication.",
    icon: Headphones,
  },
  {
    name: "Sales administration",
    copy: "CRM management, pipeline updates, quotations and follow-up administration.",
    icon: BriefcaseBusiness,
  },
  {
    name: "E-commerce support",
    copy: "Product administration, order processing, marketplace support and customer service.",
    icon: ShoppingBag,
  },
  {
    name: "Bookkeeping administration",
    copy: "Invoice administration, financial data entry and routine accounts support.",
    icon: Calculator,
  },
  {
    name: "Operations support",
    copy: "Process documentation, reporting and practical business administration.",
    icon: Settings2,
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
            <r.icon className="size-5" size={21} strokeWidth={1.5} />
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
            No upfront recruitment enquiry fee. No monthly recruitment subscription. Candidates
            never pay to register or find work.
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
            Payment timing and the fee trigger will be agreed in the final{" "}
            <Link to="/client-terms" className="underline">
              client terms
            </Link>
            . You agree working arrangements and pay the candidate directly.
          </p>
        </div>
      </div>
    </section>
  );
}
export function HomePage() {
  return (
    <>
      <section className="hero professional-hero">
        <img
          src={collaboration.url}
          alt="Professionals collaborating around laptops in a contemporary workspace"
          className="hero-background"
          fetchPriority="high"
        />
        <div className="site-width">
          <div className="hero-badge">
            <span className="status-dot" /> Based in South Wales. Connecting businesses across the
            UK.
          </div>
          <h1 className="hero-title">
            Find the right <span>remote support</span> for your business.
          </h1>
          <p className="hero-copy">
            Connect with experienced remote professionals based in the Philippines. We source and
            introduce suitable candidates for part-time and full-time roles, helping UK businesses
            find the support they need.
          </p>
          <div className="hero-actions">
            <Button asChild className="h-12 px-6">
              <Link to="/for-businesses">
                Find remote support <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 px-6">
              <Link to="/register">
                Register as a candidate <ArrowRight />
              </Link>
            </Button>
          </div>
          <p className="hero-note">
            <Check className="size-3 text-primary" /> One-off £299 placement fee. No monthly fees.
            Candidates register for free.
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
              <h2>Practical support for your everyday workload.</h2>
            </div>
            <p className="section-copy">
              From everyday admin to customer care, find the support you need to do more of what you
              do best.
            </p>
          </div>
          <Roles />
          <p className="section-copy mt-6">
            Request part-time, full-time or flexible weekly hours. Availability depends on candidate
            experience and suitability for your role.
          </p>
        </div>
      </section>
      <section className="section section-soft">
        <div className="site-width">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Recruitment, without the runaround</span>
              <h2>A clear path from requirements to introductions.</h2>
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
      <LocalSupport />
      <PricingBand />
      <section className="section">
        <div className="site-width candidate-section">
          <div className="candidate-photo">
            <img
              src={workspace.url}
              alt="Laptop and documents in a contemporary home workspace"
              className="candidate-image"
              loading="lazy"
            />
            <span className="photo-caption">
              <MapPin className="size-3 text-primary" /> Professional support · Part-time &
              full-time
            </span>
          </div>
          <div>
            <span className="eyebrow">For remote professionals</span>
            <h2>Find opportunities to work with UK businesses.</h2>
            <p className="section-copy">
              Share your experience and availability. Where suitable opportunities arise, we may
              contact you. Registration is not a guarantee of work or an interview.
            </p>
            <p className="mt-5 flex items-center gap-2 text-xs font-semibold">
              <ShieldCheck className="size-4 text-primary" /> Free to register. Always free for
              candidates.
            </p>
            <Button asChild variant="outline" className="mt-7 h-11">
              <Link to="/register">
                Register as a candidate <ArrowUpRight />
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
      <section className="section guide-promo">
        <div className="site-width section-heading">
          <div>
            <span className="eyebrow">Plan ahead · Employer resource</span>
            <h2>A practical guide to hiring remote support for 2027.</h2>
            <p className="section-copy mt-4">
              Define the role, assess candidates and prepare a secure, productive working
              arrangement. A useful guide, not a salary comparison.
            </p>
          </div>
          <Button asChild variant="outline" className="h-12">
            <Link to="/employer-guide">
              Read the employer guide <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function CandidatePage() {
  return (
    <>
      <PageIntro
        eyebrow="For virtual assistants"
        title="Find opportunities to work with UK businesses."
      >
        Your experience deserves the right opportunity. Connect with UK businesses seeking skilled
        remote support, with no registration or introduction fees.
      </PageIntro>
      <section className="section">
        <div className="site-width candidate-section">
          <div>
            <span className="eyebrow">Your career. Your choice.</span>
            <h2>Professional support. Your next step.</h2>
            <p className="section-copy">
              We introduce suitable opportunities based on your skills and experience. You choose
              whether to pursue them, interview directly and agree your own working arrangements.
            </p>
            <ul className="check-list">
              {[
                "No registration, application, introduction, work-finding or placement fees.",
                "You decide which opportunities are right for you.",
                "The business engages and pays you directly.",
                "Your profile is private, not a public listing.",
                "Your information is shared only with appropriate consent.",
                "Part-time and full-time opportunities, depending on suitability.",
                "Registration does not guarantee work or an interview.",
              ].map((t) => (
                <li key={t}>
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
            <Button asChild className="h-12">
              <Link to="/register">
                Register as a candidate <ArrowUpRight />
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
              src={workspace.url}
              alt="A laptop and planning materials in a home-office workspace"
              className="candidate-image"
            />
            <span className="photo-caption">
              <MapPin className="size-3" /> Philippines
            </span>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="site-width">
          <span className="eyebrow">Your candidate journey</span>
          <h2>From your experience to a suitable introduction.</h2>
          <CandidateSteps />
          <h2 className="mt-12">Types of professional support</h2>
          <div className="mt-8">
            <Roles />
          </div>
        </div>
      </section>
    </>
  );
}

export function CandidateSteps() {
  return (
    <ol className="candidate-steps">
      {[
        "Register your interest for free.",
        "Provide your skills, experience and availability.",
        "We review your information.",
        "Where suitable opportunities arise, we may contact you.",
        "With appropriate permission, you may be introduced to a UK business.",
        "Discuss and agree your working arrangement directly with the business.",
      ].map((t, i) => (
        <li key={t}>
          <span className="candidate-step-number">0{i + 1}</span>
          <p>{t}</p>
        </li>
      ))}
    </ol>
  );
}
export function LocalSupport() {
  return (
    <section className="section section-soft">
      <div className="site-width local-support">
        <div>
          <span className="eyebrow">
            <MapPin className="size-3" /> South Wales roots. UK-wide reach.
          </span>
          <h2>
            Local recruitment support.
            <br />
            Experienced remote professionals.
          </h2>
          <p className="section-copy mt-5">
            Based in Wales, we help local businesses explore practical remote support. Speak with us
            directly, or arrange an in-person meeting where appropriate.
          </p>
          <Button asChild variant="outline" className="mt-6 h-11">
            <Link to="/contact">
              Speak with our team <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div>
          <h3 className="text-base font-semibold">Closer to your business.</h3>
          <p className="section-copy mt-4">
            Swansea · Neath · Port Talbot · Bridgend · Cardiff · Llanelli · Carmarthen · Newport ·
            Across South Wales
          </p>
          <p className="section-copy mt-5">
            Outside Wales? We can work with businesses throughout the UK. You and your chosen
            candidate agree your own contract, hours and payment directly.
          </p>
        </div>
      </div>
    </section>
  );
}
