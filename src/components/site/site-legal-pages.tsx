import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { COMPANY, LAUNCH_YEAR } from "@/components/site/site-data";
import { Disclosure, SectionEyebrow } from "@/components/site/site-shared";

function LegalLayout({ eyebrow, title, intro, updated = `Last updated: ${LAUNCH_YEAR}`, withDisclosure = false, children }: { eyebrow: string; title: string; intro: string; updated?: string; withDisclosure?: boolean; children: ReactNode }) {
  return (
    <article className="legal-page site-container">
      <header className="legal-heading">
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <h1 className="display-heading">{title}</h1>
        <p>{intro}</p>
        <p className="legal-updated">{updated}</p>
        {withDisclosure ? <Disclosure /> : null}
      </header>
      <div className="legal-content">{children}</div>
    </article>
  );
}

const contactLine = (
  <>
    Questions? Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or call {COMPANY.phone} ({COMPANY.supportHours}).
  </>
);

export function PrivacyPolicyPage() {
  return (
    <LegalLayout eyebrow="PRIVACY" title="Privacy policy" intro={`How ${COMPANY.name} handles information you share with us.`}>
      <section><h2>What we collect</h2><p>When you use our request form or call us, we may collect your name, email address, phone number, ZIP or postal code and the details you choose to share about what you need help with.</p></section>
      <section><h2>How we use it</h2><p>We use this information to respond to your request, provide the assistance you asked for, and keep a record of our conversations so we can follow up. We don’t sell your personal information.</p></section>
      <section><h2>What we never ask for</h2><p>We never request your provider account passwords, login credentials, full payment card details or other sensitive credentials in order to help you. If someone contacts you claiming to be us and asks for these, please do not share them and let us know.</p></section>
      <section><h2>Secure connection</h2><p>This website is served over HTTPS so that information sent between your browser and our site is encrypted in transit.</p></section>
      <section><h2>Request forms</h2><p>Our request form prepares a draft in your own email app. Nothing is transmitted by the website itself; information reaches us only if you choose to send the email.</p></section>
      <section><h2>Service providers</h2><p>We use ordinary business tools such as email and telephone services to communicate with you. These providers process information only to deliver those services to us.</p></section>
      <section><h2>Retention and your choices</h2><p>We keep request details only as long as needed to assist you and meet legal or accounting obligations. You can ask to access, correct or delete the information you’ve shared with us at any time.</p></section>
      <section><h2>Contact</h2><p>{contactLine}</p></section>
    </LegalLayout>
  );
}

export function TermsPage() {
  return (
    <LegalLayout eyebrow="TERMS" title="Terms & conditions" intro={`Please read these terms before using ${COMPANY.name}.`} withDisclosure>
      <section><h2>Who we are</h2><p>{COMPANY.name} is a service assistance startup launched in {LAUNCH_YEAR}. We provide guidance, information and support to help people understand and manage home internet, cable and streaming services. We do not provide, sell or bill for any of those services.</p></section>
      <section><h2>Our services and fees</h2><p>We charge a service fee for the assistance we provide. This fee is separate from, and in addition to, anything your own provider charges. We explain our fee before you begin. Your provider’s billing is unchanged.</p></section>
      <section><h2>Your responsibilities</h2><p>Please give us accurate information, and never share provider passwords or sensitive credentials with us. Decisions about your services, and any agreements with providers, are yours alone.</p></section>
      <section><h2>Provider names and trademarks</h2><p>Any provider or product names we mention are for descriptive reference only and remain the property of their respective owners. Mentions do not suggest any partnership, endorsement or authorisation.</p></section>
      <section><h2>No guarantees about third-party services</h2><p>Availability, speeds, channel line-ups and offers are controlled by providers and can change. We can’t guarantee any outcome from a provider’s service.</p></section>
      <section><h2>Refunds</h2><p>Refund requests can be submitted within 7 to 15 days of service purchase, depending on the type of assistance provided. Please see our <Link to="/refund-policy">Refund Policy</Link> for full eligibility details.</p></section>
      <section><h2>Limitation of liability</h2><p>To the extent permitted by law, we are not liable for indirect or consequential losses arising from your use of this site or our guidance, or from the services of any provider.</p></section>
      <section><h2>Changes</h2><p>We may update these terms from time to time. The version published on this page applies.</p></section>
      <section><h2>Contact</h2><p>{contactLine}</p></section>
    </LegalLayout>
  );
}

export function RefundPolicyPage() {
  return (
    <LegalLayout eyebrow="REFUNDS" title="Refund policy" intro="How refund requests work for our assistance services." withDisclosure>
      <section><h2>Refund window</h2><p>Refund requests can be submitted within 7 to 15 days of service purchase, depending on the type of assistance provided. Please review this page for full eligibility details.</p></section>
      <section><h2>What eligibility depends on</h2><ul><li><strong>Service type.</strong> Different kinds of assistance fall under different windows within the 7 to 15 day range. We confirm the applicable window when you request help.</li><li><strong>Whether assistance has been delivered.</strong> If guidance or support has already been provided, a refund may be partial or may not apply.</li></ul></section>
      <section><h2>How to request a refund</h2><p>{contactLine} Include your name, the email or phone number you used, and a short note on why you’re asking. We’ll review your request and reply with the outcome.</p></section>
      <section><h2>What isn’t covered</h2><p>Our fee covers our assistance only. Charges from your service provider are separate; we can’t refund them or change them, and you’ll need to contact your provider about those.</p></section>
      <section><h2>No unconditional guarantee</h2><p>Refunds are considered case by case under this policy and aren’t automatic.</p></section>
    </LegalLayout>
  );
}

export function DisclaimerPage() {
  return (
    <LegalLayout eyebrow="DISCLAIMER" title="Disclaimer" intro="Important information about the nature of our service." withDisclosure>
      <section><h2>Not a service provider</h2><p>{COMPANY.name} does not provide internet, cable or streaming service and does not sell plans or subscriptions. We offer guidance and assistance only.</p></section>
      <section><h2>No affiliation</h2><p>We have no affiliation with any provider. We do not represent, speak for or act on behalf of any provider, and our staff will never present themselves as provider employees.</p></section>
      <section><h2>Trademarks</h2><p>All product and company names are trademarks™ or registered trademarks® of their respective holders. Their use on this site is for descriptive reference only.</p></section>
      <section><h2>Information accuracy</h2><p>We aim to keep the information on this site helpful and up to date, but provider offerings change often. Always confirm details, availability and charges directly with your provider before making a decision.</p></section>
      <section><h2>Fees</h2><p>Our assistance fee is separate from any provider charges. Provider billing is unaffected by our service.</p></section>
      <section><h2>Contact</h2><p>{contactLine}</p></section>
    </LegalLayout>
  );
}
