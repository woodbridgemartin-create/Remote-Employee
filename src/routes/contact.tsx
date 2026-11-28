import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { PageIntro } from "@/components/public-content";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ContactForm } from "@/components/recruitment-forms";
import { company } from "@/lib/company";
import { Mail, ArrowUpRight } from "lucide-react";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact our recruitment team",
      "Contact Remote Employee at hello@remoteemployee.co.uk for recruitment enquiries, candidate questions or privacy and complaints requests.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <>
      <PageIntro eyebrow="Get in touch" title="Let’s start a conversation.">
        Have a role in mind, a candidate question or something else you’d like to discuss? We’d like
        to hear from you.
      </PageIntro>
      <section className="section">
        <div className="site-width form-layout">
          <div>
            <span className="role-icon">
              <Mail />
            </span>
            <h2>Talk to our team.</h2>
            <a
              href="mailto:hello@remoteemployee.co.uk"
              className="text-primary text-base underline break-all"
            >
              hello@remoteemployee.co.uk
            </a>
            <p className="section-copy mt-6">{company.legalStatement}</p>
          </div>
          <div className="prose-content">
            <h2 className="mt-0">Looking for a remote employee?</h2>
            <p>
              Share your role and requirements on our business enquiry page. No business account is
              needed.
            </p>
            <Button asChild className="mt-5 h-11">
              <Link to="/for-businesses">
                Start a recruitment enquiry <ArrowUpRight />
              </Link>
            </Button>
            <h2>Looking for your next opportunity?</h2>
            <p>
              Candidate registration is free. Build a private profile to be considered for relevant
              UK business opportunities.
            </p>
            <Button asChild variant="outline" className="mt-5 h-11">
              <Link to="/register">
                Candidate registration <ArrowUpRight />
              </Link>
            </Button>
            <h2>Local conversations in South Wales</h2>
            <p>
              Remote Employee is based in South Wales. We can speak with local businesses directly
              and arrange an in-person meeting where appropriate. We also work with businesses
              throughout the UK. Our registered office in London is not a claimed South Wales
              meeting location.
            </p>
            <h2>Privacy, account deletion or complaints</h2>
            <p>
              Email our team and describe your request. For account deletion, contact us from the
              email address associated with your account. Please do not include passwords or
              unnecessary sensitive documents.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="site-width max-w-3xl">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
