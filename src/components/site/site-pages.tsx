import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock,
  Compass,
  Gamepad2,
  Headphones,
  House,
  KeyRound,
  LifeBuoy,
  ListChecks,
  Mail,
  MessageSquareText,
  Mic,
  Phone,
  Router,
  Tv,
  Truck,
  Users,
  Video,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { COMPANY, LAUNCH_YEAR } from "@/components/site/site-data";
import { ArrowLink, Disclosure, EnquiryForm, SectionEyebrow, WhatsAppAction } from "@/components/site/site-shared";

/* ---------- shared pieces ---------- */

function SectionHead({ eyebrow, title, children, center = false }: { eyebrow: string; title: string; children?: string; center?: boolean }) {
  return (
    <div className={`section-head${center ? " is-center" : ""}`}>
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <h2 className="section-heading">{title}</h2>
      {children ? <p className="body-lead">{children}</p> : null}
    </div>
  );
}

function Photo({ src, alt, caption, priority = false, className = "" }: { src: string; alt: string; caption?: string; priority?: boolean; className?: string }) {
  return (
    <figure className={`photo ${className}`}>
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
      {caption ? <figcaption className="image-caption">{caption}</figcaption> : null}
    </figure>
  );
}

function IconCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: string }) {
  return (
    <article className="icon-card">
      <span className="icon-chip"><Icon aria-hidden="true" /></span>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

function StatStrip({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="stat-strip">
      {items.map((item) => (
        <div key={item.label} className="stat">
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="steps-grid">
      {items.map((item, i) => (
        <article key={item.title} className="step-card">
          <span className="step-no">{i + 1}</span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>
      ))}
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((i) => <li key={i}><Check aria-hidden="true" /> {i}</li>)}
    </ul>
  );
}

function CtaBand({ eyebrow, title, children }: { eyebrow: string; title: string; children: string }) {
  return (
    <section className="cta-band">
      <div className="cta-band-inner">
        <div>
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h2>{title}</h2>
          <p>{children}</p>
        </div>
        <Button asChild className="button-contrast" size="lg">
          <Link to="/contact" hash="enquiry">Get Assistance <ArrowRight /></Link>
        </Button>
      </div>
    </section>
  );
}

const HOW_IT_WORKS = [
  { title: "Tell us what’s going on", body: "Share what you’re trying to sort out — a move, a slow connection, a TV setup — through the form or by phone." },
  { title: "We walk through it with you", body: "A support specialist explains your options in plain language and helps you work out what suits your household." },
  { title: "You stay in control", body: "You make the decisions and deal with your provider directly. We guide, explain and help along the way." },
];

/* ---------- FAQ ---------- */

type FaqGroup = { group: string; items: { question: string; answer: string }[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    group: "About us",
    items: [
      { question: "Are you an official cable or internet service provider?", answer: "No. We’re an independent assistance startup. We don’t run networks or deliver internet, cable or streaming service. We help people understand and work through their options." },
      { question: "Do you sell internet, cable or streaming plans?", answer: "No. We offer guidance and hands-on assistance only. Any plan or subscription is set up directly between you and your chosen provider." },
      { question: "Which providers do you support?", answer: "We may mention a range of cable, internet and streaming providers while we guide you, purely for reference. We have no affiliation with any of them." },
    ],
  },
  {
    group: "Fees & billing",
    items: [
      { question: "Do you charge for your services?", answer: "Yes. Our assistance fee is separate from anything your provider charges, and we explain it clearly before you begin." },
      { question: "Will I still be billed by my service provider?", answer: "Yes. Your provider’s billing stays exactly as it is. Our fee covers our assistance only." },
      { question: "Are your services refundable?", answer: "Refund requests can be submitted within 7 to 15 days of purchase, depending on the type of assistance provided. Eligibility depends on the service type and whether assistance has already been delivered. See our Refund Policy for the details." },
    ],
  },
  {
    group: "Privacy & safety",
    items: [
      { question: "Do you need my account passwords or sensitive information?", answer: "No. We never ask for your provider passwords or login credentials. If anyone asks you for them in our name, please stop and contact us." },
      { question: "How do you use the details I share?", answer: "We use them to respond to your request and provide the assistance you asked for. Our Privacy Policy explains what we collect and why." },
    ],
  },
  {
    group: "Getting help",
    items: [
      { question: "How do I get started?", answer: "Send a short request through the contact form or call us during support hours. We’ll talk through what you need and what the next step looks like." },
      { question: "What kinds of things can you help with?", answer: "Understanding internet speed needs, comparing what’s on offer in your area, preparing for a move, improving Wi-Fi coverage, setting up TV and streaming, and troubleshooting everyday connection problems." },
    ],
  },
];

function FaqAccordion({ groups = FAQ_GROUPS }: { groups?: FaqGroup[] }) {
  return (
    <div className="faq-groups">
      {groups.map((g) => (
        <div key={g.group} className="faq-group">
          <h3>{g.group}</h3>
          <Accordion className="faq-list" collapsible type="single">
            {g.items.map((item, i) => (
              <AccordionItem key={item.question} value={`${g.group}-${i}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent className="faq-answer">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ))}
    </div>
  );
}

export function FaqPage() {
  return (
    <>
      <section className="faq-page-head site-container">
        <SectionEyebrow>FAQ</SectionEyebrow>
        <h1 className="display-heading">Straight answers to common questions.</h1>
        <p className="body-lead">Can’t find what you’re looking for? <Link to="/contact" className="inline-link">Speak with support</Link>.</p>
      </section>
      <section className="section site-container" style={{ paddingTop: 0 }}>
        <FaqAccordion />
      </section>
      <CtaBand eyebrow="STILL CURIOUS?" title="Ask us anything.">Our support team is happy to talk it through.</CtaBand>
    </>
  );
}

/* ---------- Home ---------- */

const HOUSEHOLDS = [
  { label: "1–2 people", title: "Light, everyday use", body: "Browsing, email, music and a show in the evening. Moderate speeds usually cover this comfortably, and the focus is often on a steady connection rather than a big number.", points: ["Typically a few devices at a time", "Video calls rarely overlap", "Simple setups tend to work well"] },
  { label: "3–4 people", title: "A busy shared home", body: "Several people streaming, studying and working at once. Higher speeds and good Wi-Fi placement tend to matter more here.", points: ["Overlapping video calls and streams", "Phones, tablets and consoles online together", "Coverage across several rooms matters"] },
  { label: "5+ people", title: "A full, connected household", body: "Lots of devices, smart-home gear and heavy uploads or gaming. We’d look at higher-speed options and whole-home coverage together.", points: ["Many devices running all day", "Large downloads and cloud backups", "Mesh-style coverage is worth considering"] },
];

export function HomePage() {
  const [selected, setSelected] = useState(1);
  const fit = HOUSEHOLDS[selected]!;
  const topQuestions: FaqGroup[] = [
    { group: "Top questions", items: [FAQ_GROUPS[0]!.items[1]!, FAQ_GROUPS[1]!.items[0]!, FAQ_GROUPS[2]!.items[0]!] },
  ];

  return (
    <>
      <section className="dch-hero">
        <img className="dch-hero-bg" src="/images/northline-home.webp" alt="" />
        <div className="dch-hero-inner site-container">
          <div className="dch-hero-copy">
            <span className="dch-hero-pill"><span className="dot" /> Friendly help, in plain language</span>
            <h1>Home internet and <span>cable TV</span>, made simple.</h1>
            <p>Choosing, setting up or fixing your connection shouldn’t feel like a puzzle. We help you understand your options and get things working.</p>
            <div className="hero-actions">
              <Button asChild size="lg" className="dch-hero-cta"><Link to="/contact" hash="enquiry">Get Assistance <ArrowRight /></Link></Button>
              <Link to="/contact" className="dch-hero-link">Speak With Support <ArrowRight /></Link>
            </div>
            <ul className="dch-hero-points">
              <li>Internet</li><li>Cable TV</li><li>Streaming</li><li>Wi-Fi setup</li>
            </ul>
          </div>
          <div className="dch-hero-card">
            <img src="/images/northline-family-tv.webp" alt="A family watching television together on the sofa" />
            <div className="dch-hero-card-badge is-top"><Wifi aria-hidden="true" /><div><strong>Wi-Fi help</strong><span>Setup &amp; coverage tips</span></div></div>
            <div className="dch-hero-card-badge is-bottom"><Tv aria-hidden="true" /><div><strong>Cable &amp; streaming</strong><span>Channels, boxes &amp; apps</span></div></div>
          </div>
        </div>
      </section>

      <section className="stat-band">
        <div className="site-container">
          <StatStrip items={[
            { value: String(LAUNCH_YEAR), label: "Year we launched" },
            { value: "7–15 days", label: "Refund request window*" },
            { value: "Never", label: "Asked for your passwords" },
            { value: "Mon–Sat", label: "Phone support days" },
          ]} />
          <p className="stat-note">*Subject to the type of assistance and whether it has been delivered. See the Refund Policy.</p>
        </div>
      </section>

      <section className="section-alt">
        <div className="site-container">
          <SectionHead eyebrow="WHAT WE HELP WITH" title="Everyday connection questions, handled." center>
            Whether you’re starting fresh or fixing something that’s been bugging you for months.
          </SectionHead>
          <div className="card-grid card-grid--3">
            <IconCard icon={Compass} title="Understanding your options">We explain what’s typically available at your address and what the terms mean.</IconCard>
            <IconCard icon={ListChecks} title="Setup guidance">Step-by-step help getting routers, TV boxes and apps ready to go.</IconCard>
            <IconCard icon={Wifi} title="Wi-Fi coverage">Practical tips for dead spots, router placement and busy networks.</IconCard>
            <IconCard icon={LifeBuoy} title="Troubleshooting">Patient help with slow speeds, dropouts and devices that won’t connect.</IconCard>
            <IconCard icon={Truck} title="Moving home">A checklist and guidance for transferring or starting service at a new address.</IconCard>
            <IconCard icon={Tv} title="TV & streaming">Help with channel line-ups, DVR basics, remotes and streaming apps.</IconCard>
          </div>
        </div>
      </section>

      <section className="section site-container">
        <SectionHead eyebrow="FIND YOUR FIT" title="How big is your household?" center>
          Pick the option closest to your home for a quick idea of what to ask about.
        </SectionHead>
        <div className="tier-selector" role="radiogroup" aria-label="Choose your household size">
          {HOUSEHOLDS.map((h, i) => (
            <button key={h.label} type="button" role="radio" aria-checked={i === selected} className={`tier-pill${i === selected ? " is-active" : ""}`} onClick={() => setSelected(i)}>
              {h.label}
            </button>
          ))}
        </div>
        <div className="fit-panel" aria-live="polite">
          <h3>{fit.title}</h3>
          <p>{fit.body}</p>
          <CheckList items={fit.points} />
          <Button asChild><Link to="/contact" hash="enquiry">Talk it through with us <ArrowRight /></Link></Button>
        </div>
      </section>

      <section className="section-alt">
        <div className="site-container split">
          <Photo src="/images/northline-family-tv.webp" alt="A family watching television together on the sofa" caption="Movie night should start without a struggle." />
          <div className="split-copy">
            <SectionEyebrow>TV &amp; STREAMING</SectionEyebrow>
            <h2 className="section-heading">Get comfortable with your TV setup.</h2>
            <p className="body-lead">From understanding channel line-ups to getting a voice remote paired and a DVR working, we help you feel confident with the screen in your living room.</p>
            <CheckList items={["Channel and package terms explained", "DVR, remote and app setup guidance", "Help when something stops working"]} />
            <ArrowLink to="/cable-tv">Explore TV &amp; streaming help</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section site-container">
        <SectionHead eyebrow="HOW IT WORKS" title="Three simple steps." center>
          No pressure and no jargon, just someone patient on your side.
        </SectionHead>
        <Steps items={HOW_IT_WORKS} />
      </section>

      <section className="section site-container">
        <div className="split split--reverse">
          <Photo src="/images/northline-home-work.webp" alt="A person working from home on a laptop during a video call" caption="Calls that don’t freeze start with the right setup." />
          <div className="split-copy">
            <SectionEyebrow>WORK, STUDY &amp; PLAY</SectionEyebrow>
            <h2 className="section-heading">A connection that keeps up with your day.</h2>
            <p className="body-lead">Remote work, online classes and gaming each put different demands on a connection. We help you figure out what yours needs.</p>
            <div className="card-grid card-grid--2">
              <IconCard icon={Video} title="Remote work">Tips for steady video calls and reliable uploads.</IconCard>
              <IconCard icon={Gamepad2} title="Gaming">Pointers for lower lag and smoother downloads.</IconCard>
            </div>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="site-container split">
          <div className="split-copy">
            <SectionEyebrow>WI-FI AT HOME</SectionEyebrow>
            <h2 className="section-heading">Fewer dead spots, calmer evenings.</h2>
            <p className="body-lead">Most “internet problems” turn out to be Wi-Fi problems. We’ll help you check router placement, interference and whether extra coverage would make a difference.</p>
            <CheckList items={["Router placement and settings walkthrough", "Understanding mesh and range extenders", "Questions to ask your provider"]} />
          </div>
          <Photo src="/images/northline-internet.webp" alt="A Wi-Fi router on a shelf in a bright home office" />
        </div>
      </section>

      <section className="section site-container">
        <SectionHead eyebrow="WHAT TO EXPECT" title="Clear about what we do, and what we don’t." center />
        <div className="expect-grid">
          <article className="expect-card">
            <h3>What we do</h3>
            <CheckList items={["Explain options in plain language", "Guide you through setup and troubleshooting", "Share our assistance fee up front", "Respect your time and your decisions"]} />
          </article>
          <article className="expect-card is-not">
            <h3>What we don’t do</h3>
            <ul className="check-list">
              {["Provide or sell internet, cable or streaming service", "Handle your provider billing", "Ask for your provider passwords", "Pressure you into anything"].map((i) => <li key={i}><X aria-hidden="true" /> {i}</li>)}
            </ul>
          </article>
        </div>
      </section>

      <section className="section-alt">
        <div className="site-container">
          <SectionHead eyebrow="WHO WE HELP" title="Made for real households." center />
          <div className="card-grid card-grid--4">
            <IconCard icon={Users} title="Busy families">Keeping everyone online without the daily arguments.</IconCard>
            <IconCard icon={Video} title="Remote workers">A dependable home-office connection.</IconCard>
            <IconCard icon={House} title="Movers & renters">Getting set up quickly at a new address.</IconCard>
            <IconCard icon={Headphones} title="Anyone who’d like a patient guide">Plain explanations, no rush.</IconCard>
          </div>
        </div>
      </section>

      <section className="section site-container">
        <SectionHead eyebrow="TOP QUESTIONS" title="Quick answers." />
        <FaqAccordion groups={topQuestions} />
        <p className="more-link"><ArrowLink to="/faq">Read the full FAQ</ArrowLink></p>
      </section>

      <CtaBand eyebrow="READY WHEN YOU ARE" title="Let’s sort it out together.">Tell us what you need and a support specialist will be in touch.</CtaBand>
    </>
  );
}

/* ---------- Internet ---------- */

export function InternetPage() {
  return (
    <>
      <section className="internet-hero site-container">
        <div className="hero-copy">
          <span className="live-pill"><span className="dot" /> Home internet assistance</span>
          <h1 className="display-heading">Make sense of your home internet.</h1>
          <p>Speeds, equipment, coverage, contracts: we help you understand it all and work out what suits the way you live online.</p>
          <div className="hero-actions"><Button asChild size="lg"><Link to="/contact" hash="enquiry">Get Assistance <ArrowRight /></Link></Button></div>
          <p className="availability-note">What’s available differs from address to address. We help you ask the right questions of your provider.</p>
        </div>
        <Photo className="hero-photo" src="/images/northline-fiber.webp" alt="Fiber-optic cables glowing softly" caption="Fiber, cable, wireless: we help you understand the differences." priority />
      </section>

      <section className="section site-container">
        <SectionHead eyebrow="HOW WE HELP" title="From “where do I start?” to “it’s working.”" center />
        <Steps items={[
          { title: "Understand your needs", body: "We ask about your household, devices and daily routines to build a picture of what you actually use." },
          { title: "Explore your options", body: "We explain connection types and typical speed ranges, and help you prepare questions for providers." },
          { title: "Get set up and settled", body: "We guide you through setup, test your coverage and help tidy up anything that isn’t right." },
        ]} />
      </section>

      <section className="section-alt">
        <div className="site-container">
          <SectionHead eyebrow="SPEED GUIDE" title="What speed do you really need?" center>
            Rough, friendly guidance. Your provider confirms what’s available at your address.
          </SectionHead>
          <div className="tier-grid">
            {HOUSEHOLDS.map((h) => (
              <article key={h.label} className="tier-card">
                <span className="speed-tag">{h.label}</span>
                <h3 className="tier-name">{h.title}</h3>
                <p className="tier-blurb">{h.body}</p>
                <CheckList items={h.points} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section site-container">
        <div className="split">
          <div className="split-copy">
            <SectionEyebrow>WORK, LEARN &amp; GAME</SectionEyebrow>
            <h2 className="section-heading">Matching your connection to your day.</h2>
            <p className="body-lead">Video calls, large uploads and online games care about different things. We’ll explain which factors matter for you.</p>
            <div className="card-grid card-grid--2">
              <IconCard icon={Gamepad2} title="Gaming">Why latency matters as much as speed.</IconCard>
              <IconCard icon={Video} title="Work from home">Keeping calls clear while others stream.</IconCard>
            </div>
          </div>
          <Photo src="/images/northline-home-work.webp" alt="A person on a video call at a home desk" />
        </div>
      </section>

      <section className="section-alt">
        <div className="site-container split split--reverse">
          <Photo src="/images/northline-internet.webp" alt="A Wi-Fi router placed in a bright room" />
          <div className="split-copy">
            <SectionEyebrow>WHOLE-HOME WI-FI</SectionEyebrow>
            <h2 className="section-heading">Better coverage in every room.</h2>
            <p className="body-lead">We help you understand router placement, mesh systems and when a simple change fixes the problem.</p>
            <CheckList items={["Find and reduce dead spots", "Understand mesh vs. extenders", "Set up guest and family networks"]} />
          </div>
        </div>
      </section>

      <section className="section site-container">
        <SectionHead eyebrow="TRANSPARENCY" title="Clear fees, clear roles." center />
        <div className="card-grid card-grid--3">
          <IconCard icon={BadgeCheck} title="Our fee is separate">Our assistance fee is explained before we begin and is separate from provider charges.</IconCard>
          <IconCard icon={Router} title="Your provider stays your provider">Service, equipment and billing remain between you and your provider.</IconCard>
          <IconCard icon={KeyRound} title="No passwords, ever">We never need your provider login to help you.</IconCard>
        </div>
      </section>

      <CtaBand eyebrow="NEED A HAND?" title="Tell us about your connection.">We’ll help you figure out the next step.</CtaBand>
    </>
  );
}

/* ---------- Cable TV ---------- */

export function CableTvPage() {
  return (
    <>
      <section className="tv-hero site-container">
        <div className="hero-copy">
          <span className="live-pill"><span className="dot" /> TV &amp; streaming assistance</span>
          <h1 className="display-heading">Get more out of your TV setup.</h1>
          <p>Channel line-ups, DVRs, voice remotes and streaming apps can be confusing. We help you understand them and get everything working together.</p>
          <div className="hero-actions"><Button asChild size="lg"><Link to="/contact" hash="enquiry">Get Assistance <ArrowRight /></Link></Button></div>
        </div>
        <Photo className="hero-photo" src="/images/northline-tv.webp" alt="A family relaxing together while watching television" caption="Everyone on the sofa, nothing buffering." priority />
      </section>

      <section className="section site-container">
        <div className="split">
          <Photo src="/images/northline-family-tv.webp" alt="A family watching a program on a large television" />
          <div className="split-copy">
            <SectionEyebrow>4K &amp; CLOUD DVR EXPLAINED</SectionEyebrow>
            <h2 className="section-heading">Understand what your TV can do.</h2>
            <p className="body-lead">Many providers offer 4K viewing and cloud-based recording. We explain what that means and what to check for on your own screens.</p>
            <div className="card-grid card-grid--2">
              <IconCard icon={Tv} title="4K viewing">What your TV and connection need to work together.</IconCard>
              <IconCard icon={MessageSquareText} title="DVR basics">How recording works and how to manage your library.</IconCard>
            </div>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="site-container">
          <SectionHead eyebrow="CHANNELS & SPORTS" title="Finding the right line-up for your home." center>
            Channel line-ups differ by provider and area. We help you read the details.
          </SectionHead>
          <Steps items={[
            { title: "List what you watch", body: "News, sports, kids’ shows, movies. We start with what your household really watches." },
            { title: "Compare line-ups", body: "We show you how to read channel lists and spot what’s included in each package." },
            { title: "Ask the right questions", body: "We help you prepare questions for your provider before you decide." },
          ]} />
        </div>
      </section>

      <section className="section site-container">
        <div className="split split--reverse">
          <div className="remote-card" aria-hidden="true">
            <Mic />
            <p>“Pair my voice remote.”</p>
            <p>“Set up my recordings.”</p>
            <p>“Add my streaming apps.”</p>
          </div>
          <div className="split-copy">
            <SectionEyebrow>REMOTES &amp; DEVICES</SectionEyebrow>
            <h2 className="section-heading">Remotes, boxes and apps, working together.</h2>
            <p className="body-lead">We help with pairing a voice remote, connecting streaming apps and getting your TV inputs sorted.</p>
            <CheckList items={["Voice remote pairing guidance", "Streaming app sign-in help (we never ask for your passwords)", "Troubleshooting picture and sound issues"]} />
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="site-container">
          <div className="bundle-banner">
            <div>
              <span className="speed-tag">TV + Internet together</span>
              <h2 className="section-heading">Thinking about both? Let’s look at the whole picture.</h2>
              <p className="body-lead">If you’re reviewing internet and TV at the same time, we’ll help you understand how they fit together and what to ask about.</p>
            </div>
            <div className="bundle-actions">
              <Button asChild size="lg"><Link to="/contact" hash="enquiry">Request Help <ArrowRight /></Link></Button>
              <ArrowLink to="/internet">Internet help</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- About ---------- */

export function AboutPage() {
  return (
    <>
      <section className="story-hero site-container">
        <div className="hero-copy">
          <SectionEyebrow>ABOUT DIGITAL CABLE HUB</SectionEyebrow>
          <h1 className="display-heading">A fresh start for a frustrating topic.</h1>
          <p>{COMPANY.name} began in {LAUNCH_YEAR} with a simple idea: understanding your home internet and TV shouldn’t require a manual and a free afternoon.</p>
          <div className="hero-actions"><Button asChild><Link to="/contact">Speak With Support <ArrowRight /></Link></Button></div>
        </div>
        <Photo className="hero-photo" src="/images/northline-home-work.webp" alt="A person working comfortably at home" caption="Technology works best when it fades into the background." priority />
      </section>

      <section className="stat-band">
        <div className="site-container">
          <StatStrip items={[
            { value: String(LAUNCH_YEAR), label: "Founded" },
            { value: "Plain", label: "Language, always" },
            { value: "No", label: "Passwords requested" },
            { value: "Clear", label: "Fees, shared up front" },
          ]} />
        </div>
      </section>

      <section className="section site-container">
        <div className="split">
          <div className="split-copy">
            <SectionEyebrow>OUR STORY</SectionEyebrow>
            <h2 className="section-heading">Built by people who’ve been on hold, too.</h2>
            <p className="body-lead">We’re a young team that got tired of watching friends and family struggle with jargon, long phone queues and confusing paperwork. So we started a service that does the patient explaining.</p>
            <CheckList items={["Small, friendly support team", "Explanations without the jargon", "Every household treated as unique"]} />
          </div>
          <Photo src="/images/northline-family-tv.webp" alt="A family enjoying television at home" />
        </div>
      </section>

      <section className="section-alt">
        <div className="site-container">
          <SectionHead eyebrow="HOW WE WORK" title="Our principles." center />
          <div className="card-grid card-grid--4">
            <IconCard icon={Compass} title="Guide, don’t push">You decide; we help you understand.</IconCard>
            <IconCard icon={BadgeCheck} title="Be upfront">Our fee is separate from provider charges and explained first.</IconCard>
            <IconCard icon={KeyRound} title="Protect your information">We never ask for provider passwords.</IconCard>
            <IconCard icon={Headphones} title="Stay patient">There are no silly questions here.</IconCard>
          </div>
        </div>
      </section>

      <section className="section site-container">
        <div className="expect-grid">
          <article className="expect-card">
            <h3>What you can expect</h3>
            <CheckList items={["A polite, knowledgeable specialist", "Honest explanations of your options", "Follow-up if we say we’ll follow up"]} />
          </article>
          <article className="expect-card is-not">
            <h3>What we’re not</h3>
            <ul className="check-list">
              {["A provider of internet, cable or streaming service", "A source for your provider’s billing or account changes", "Connected to any provider"].map((i) => <li key={i}><X aria-hidden="true" /> {i}</li>)}
            </ul>
          </article>
        </div>
      </section>

      <section className="section-alt">
        <div className="site-container">
          <div className="promise">
            <Headphones aria-hidden="true" />
            <div>
              <SectionEyebrow>OUR SUPPORT PROMISE</SectionEyebrow>
              <h2 className="section-heading">A real person, a straight answer.</h2>
              <p className="body-lead">Call {COMPANY.phone} during support hours ({COMPANY.supportHours}) and you’ll reach a member of our team. If we can’t solve it on the first call, we’ll tell you what happens next.</p>
              <Button asChild><Link to="/contact">Contact support <ArrowRight /></Link></Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- Contact ---------- */

export function ContactPage() {
  return (
    <>
      <section className="contact-page site-container">
        <div className="contact-copy">
          <SectionEyebrow>CONTACT DIGITAL CABLE HUB</SectionEyebrow>
          <h1 className="display-heading">Let’s talk it through.</h1>
          <p>Ask about home internet, TV or streaming, or request a hand with something that isn’t working.</p>
          <div className="contact-details">
            <div className="contact-detail"><Phone aria-hidden="true" /><div><strong>Phone</strong><a href={`tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`}>{COMPANY.phone}</a></div></div>
            <div className="contact-detail"><Clock aria-hidden="true" /><div><strong>Support hours</strong><span>{COMPANY.supportHours}</span></div></div>
            <div className="contact-detail"><Mail aria-hidden="true" /><div><strong>Email</strong><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div></div>
            <div className="contact-detail"><House aria-hidden="true" /><div><strong>Office</strong><span>{COMPANY.address}</span></div></div>
          </div>
          <div className="call-card"><strong>When you call, you’ll hear</strong><p>“{COMPANY.callGreeting}”</p></div>
          <div className="contact-actions"><WhatsAppAction /></div>
          <Disclosure />
        </div>
        <div className="contact-side">
          <EnquiryForm id="enquiry" description="Choose what you need and tell us a little about your situation. Your email app will prepare a draft for you to review." title="Request help" />
          <p className="more-link"><ArrowLink to="/faq">Browse the FAQ</ArrowLink></p>
        </div>
      </section>
    </>
  );
}
