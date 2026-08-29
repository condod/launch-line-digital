import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Globe2,
  Menu,
  MessageSquareText,
  Phone,
  PhoneForwarded,
  ShieldCheck,
  Sparkles,
  Workflow,
  X
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { offers } from './data';
import type { Offer } from './data';

const baseUrl = import.meta.env.BASE_URL;
const phoneDisplay = '(941) 780-3258';
const phoneHref = 'tel:+19417803258';
const email = 'cdiesen@repairmagic.com';

interface Capability {
  number: string;
  title: string;
  detail: string;
  price: string;
  icon: LucideIcon;
}

const capabilities: Capability[] = [
  {
    number: '01',
    title: 'Websites with a job to do',
    detail: 'Refined, fast, mobile-first sites built around one clear action: call, request a quote, or book.',
    price: 'From $995',
    icon: Globe2
  },
  {
    number: '02',
    title: 'Lead response systems',
    detail: 'Missed-call recovery, instant acknowledgement, routing, and follow-up that protect high-intent inquiries.',
    price: 'From $499',
    icon: PhoneForwarded
  },
  {
    number: '03',
    title: 'Scheduling and intake',
    detail: 'Client-owned booking flows with availability, intake questions, confirmations, and reminders.',
    price: 'From $349',
    icon: CalendarCheck
  },
  {
    number: '04',
    title: 'Practical automation',
    detail: 'Connected forms, alerts, tasks, pipelines, and reviews with tests, failure notices, and documentation.',
    price: 'From $399',
    icon: Workflow
  }
];

const packageGroups = [
  {
    label: 'Start focused',
    title: 'Quick Wins',
    price: '$149-$599',
    detail: 'Fix one expensive leak with a fast, contained implementation.',
    includes: ['Review request system', 'Booking and reminders', 'Missed-call response', 'Quote follow-up']
  },
  {
    label: 'Connect the handoffs',
    title: 'Automated Systems',
    price: '$399-$1,995',
    detail: 'Link the moments between inquiry, response, estimate, booking, and review.',
    includes: ['Lead routing', 'Workflow automation', 'Follow-up sequences', 'Health checks and handoff']
  },
  {
    label: 'Own the experience',
    title: 'Website Systems',
    price: '$995-$1,495',
    detail: 'Pair an elevated web presence with the response system behind it.',
    includes: ['Mobile-first build', 'Conversion copy structure', 'Lead capture or booking', 'Local search foundations']
  }
];

const faqs = [
  {
    question: 'Do I have to pay a large monthly retainer?',
    answer: 'No. Every offer has a defined one-time setup price. Optional care plans cover health checks and small fixes; your production software remains in accounts you own.'
  },
  {
    question: 'Can Launch Line improve what we already use?',
    answer: 'Yes. We can begin with a single broken handoff, such as missed calls or quote follow-up, and connect it to your current website, calendar, CRM, or inbox when the tools are a sound fit.'
  },
  {
    question: 'How fast can a project launch?',
    answer: 'Focused systems typically take 1-5 business days. Website and connected workflow packages generally take 5-10 business days after content, access, and approvals are available.'
  },
  {
    question: 'Will the automation run without us watching it every day?',
    answer: 'That is the goal, but no business system is maintenance-free. We build tested triggers, failure alerts, documentation, and a named human handoff so the system remains dependable.'
  }
];

const fitSignals = [
  { label: 'The website is missing or weak', offerName: 'Website Foundation Package', icon: Globe2 },
  { label: 'Good calls are being missed', offerName: 'Missed-Call Text-Back Setup', icon: PhoneForwarded },
  { label: 'Scheduling takes too much time', offerName: 'Booking & Reminder Setup', icon: CalendarCheck },
  { label: 'Open quotes are going cold', offerName: 'Quote Follow-Up Autopilot', icon: MessageSquareText },
  { label: 'Handoffs depend on memory', offerName: 'Workflow Automation Package', icon: Workflow },
  { label: 'The entire lead path is disconnected', offerName: 'Speed-to-Lead Growth System', icon: Sparkles }
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function SiteHeader() {
  const [open, setOpen] = useState(false);

  const navigate = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="header-inner">
        <button className="brand-button" type="button" onClick={() => navigate('top')} aria-label="Launch Line Digital home">
          <img src={`${baseUrl}launch-line-digital.png`} alt="" />
          <span>Launch Line Digital</span>
        </button>

        <nav className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Primary navigation">
          <button type="button" onClick={() => navigate('services')}>Services</button>
          <button type="button" onClick={() => navigate('system')}>The system</button>
          <button type="button" onClick={() => navigate('pricing')}>Pricing</button>
          <button type="button" onClick={() => navigate('process')}>Process</button>
          <a className="nav-phone" href={phoneHref}><Phone size={17} aria-hidden="true" /> {phoneDisplay}</a>
          <button className="button button-light nav-cta" type="button" onClick={() => navigate('contact')}>
            Start a project <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <img className="hero-media" src={`${baseUrl}client-radar-interface.jpg`} alt="Launch Line Client Radar interface showing a website audit and local lead dashboard" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner">
        <p className="eyebrow light">Sarasota, Florida / Working nationwide</p>
        <h1 id="hero-title">Launch Line Digital</h1>
        <p className="hero-statement">Websites, response, and automation designed as one business system.</p>
        <p className="hero-copy">For owners ready to replace generic web pages and disconnected tools with a client-owned system that captures attention and carries the lead forward.</p>
        <div className="hero-actions">
          <button className="button button-accent" type="button" onClick={() => scrollToSection('contact')}>
            Discuss your project <ArrowRight size={19} aria-hidden="true" />
          </button>
          <a className="button button-ghost" href={phoneHref}><Phone size={18} aria-hidden="true" /> Call {phoneDisplay}</a>
        </div>
      </div>
      <div className="hero-index" aria-label="Launch Line focus areas">
        <span>01 / Presence</span>
        <span>02 / Response</span>
        <span>03 / Follow-up</span>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="section section-paper" id="services" aria-labelledby="services-title">
      <div className="section-heading">
        <p className="eyebrow">What we build</p>
        <h2 id="services-title">Every part earns its place.</h2>
        <p>Begin with a single high-friction handoff or commission the complete customer journey. Scope stays clear, accounts stay yours, and pricing stays visible.</p>
      </div>
      <div className="capability-list">
        {capabilities.map(({ number, title, detail, price, icon: Icon }) => (
          <article className="capability-row" key={number}>
            <span className="capability-number">{number}</span>
            <Icon className="capability-icon" aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
            <strong>{price}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function FitCheck({ onChoose }: { onChoose: (offer: Offer) => void }) {
  const [activeOfferName, setActiveOfferName] = useState(fitSignals[0].offerName);
  const activeOffer = offers.find((offer) => offer.name === activeOfferName) ?? offers[7];

  return (
    <section className="fit-section" id="fit-check" aria-labelledby="fit-title">
      <div className="fit-heading">
        <p className="eyebrow">Find the first move</p>
        <h2 id="fit-title">Where does the customer journey break?</h2>
        <p>Choose the most expensive friction. The recommendation stays focused on one launchable system, not a bundled retainer.</p>
      </div>
      <div className="fit-tool">
        <div className="fit-options" aria-label="Choose a business bottleneck">
          {fitSignals.map(({ label, offerName, icon: Icon }) => (
            <button
              className={activeOfferName === offerName ? 'fit-option is-active' : 'fit-option'}
              type="button"
              aria-pressed={activeOfferName === offerName}
              key={offerName}
              onClick={() => setActiveOfferName(offerName)}
            >
              <Icon size={20} aria-hidden="true" />
              <span>{label}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
        <output className="fit-result" aria-live="polite">
          <p className="eyebrow">Recommended starting point</p>
          <h3>{activeOffer.name}</h3>
          <p className="fit-outcome">{activeOffer.outcome}</p>
          <dl>
            <div><dt>Setup</dt><dd>${activeOffer.price.toLocaleString()} one time</dd></div>
            <div><dt>Typical launch</dt><dd>{activeOffer.timeline}</dd></div>
            <div><dt>Optional care</dt><dd>{activeOffer.care ? `$${activeOffer.care}/month` : 'None required'}</dd></div>
          </dl>
          <button className="button button-dark" type="button" onClick={() => onChoose(activeOffer)}>
            Use this recommendation <ArrowRight size={18} aria-hidden="true" />
          </button>
        </output>
      </div>
    </section>
  );
}

function SystemSection() {
  return (
    <section className="section section-ink" id="system" aria-labelledby="system-title">
      <div className="system-copy">
        <p className="eyebrow light">The difference</p>
        <h2 id="system-title">The website is the front door. The handoff is the business.</h2>
        <p>Most vendors stop at the click. Launch Line maps what happens next, then builds the response, routing, booking, follow-up, and review steps around the people already doing the work.</p>
      </div>
      <div className="system-flow" aria-label="Launch Line customer workflow">
        {['Attention', 'Inquiry', 'Response', 'Appointment', 'Follow-up'].map((step, index) => (
          <div className="flow-step" key={step}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{step}</strong>
            {index < 4 && <ArrowRight aria-hidden="true" />}
          </div>
        ))}
      </div>
      <div className="system-principles">
        <article>
          <ShieldCheck aria-hidden="true" />
          <h3>Client-owned</h3>
          <p>Your domain, software accounts, data, and documentation remain under your control.</p>
        </article>
        <article>
          <Workflow aria-hidden="true" />
          <h3>Tested handoffs</h3>
          <p>Triggers, stop rules, failure alerts, and a human owner are defined before launch.</p>
        </article>
        <article>
          <MessageSquareText aria-hidden="true" />
          <h3>Plain-language scope</h3>
          <p>Clear outcomes and limits replace vague retainers and hidden implementation costs.</p>
        </article>
      </div>
    </section>
  );
}

function ProductProof() {
  return (
    <section className="product-proof" aria-labelledby="proof-title">
      <div className="proof-copy">
        <p className="eyebrow">Built, not just presented</p>
        <h2 id="proof-title">We run our own operating system.</h2>
        <p>Launch Line Client Radar is the working research, audit, proposal, and follow-up product behind our sales process. It reflects the same standard we bring to client systems: focused interfaces, explicit logic, and practical handoffs.</p>
        <div className="proof-note">
          <Sparkles aria-hidden="true" />
          <span>Product interface shown with clearly labeled fictional demonstration data.</span>
        </div>
      </div>
      <figure className="proof-figure">
        <img src={`${baseUrl}client-radar-interface.jpg`} alt="Launch Line Client Radar dashboard with fictional local business data" loading="lazy" />
        <figcaption>Launch Line Client Radar / Digital sales operating system</figcaption>
      </figure>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section section-mist" id="pricing" aria-labelledby="pricing-title">
      <div className="section-heading pricing-heading">
        <p className="eyebrow">Transparent launch pricing</p>
        <h2 id="pricing-title">Start with the leak. Build toward the system.</h2>
        <p>One-time setup pricing includes configuration, testing, documentation, and handoff. Optional care and client-paid software are quoted separately.</p>
      </div>
      <div className="package-grid">
        {packageGroups.map((group, index) => (
          <article className={index === 1 ? 'package-card package-featured' : 'package-card'} key={group.title}>
            <p className="eyebrow">{group.label}</p>
            <h3>{group.title}</h3>
            <strong>{group.price}</strong>
            <p>{group.detail}</p>
            <ul>
              {group.includes.map((item) => <li key={item}><Check size={17} aria-hidden="true" /> {item}</li>)}
            </ul>
            <button className="text-button" type="button" onClick={() => scrollToSection('contact')}>
              Ask about this path <ArrowRight size={17} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
      <details className="offer-catalog">
        <summary>View all 10 fixed-price offers <ChevronDown aria-hidden="true" /></summary>
        <div className="offer-table-wrap">
          <table>
            <thead>
              <tr><th>Offer</th><th>Setup</th><th>Optional care</th><th>Typical launch</th></tr>
            </thead>
            <tbody>
              {offers.map((offer) => (
                <tr key={offer.name}>
                  <td><strong>{offer.name}</strong><span>{offer.outcome}</span></td>
                  <td>${offer.price.toLocaleString()}</td>
                  <td>{offer.care ? `$${offer.care}/mo` : 'None'}</td>
                  <td>{offer.timeline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}

function Process() {
  const steps = [
    ['01', 'Diagnose', 'Identify the one broken handoff worth fixing first.'],
    ['02', 'Design', 'Confirm the client journey, ownership, and success checks.'],
    ['03', 'Build', 'Configure the system and test real scenarios end to end.'],
    ['04', 'Launch', 'Document the workflow, hand it over, and verify the first run.']
  ];

  return (
    <section className="section section-paper process" id="process" aria-labelledby="process-title">
      <div className="section-heading compact">
        <p className="eyebrow">How we work</p>
        <h2 id="process-title">A short path from friction to launch.</h2>
      </div>
      <div className="process-grid">
        {steps.map(([number, title, detail]) => (
          <article key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <div>
        <p className="eyebrow light">Common questions</p>
        <h2 id="faq-title">Clear before we build.</h2>
      </div>
      <div className="faq-list">
        {faqs.map((item) => (
          <details key={item.question}>
            <summary>{item.question}<ChevronDown aria-hidden="true" /></summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function ProjectInquiry({ recommendation }: { recommendation: Offer | null }) {
  const [status, setStatus] = useState('');
  const [interest, setInterest] = useState('Website and lead response');

  useEffect(() => {
    if (recommendation) setInterest(recommendation.name);
  }, [recommendation]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const business = String(form.get('business') ?? '').trim();
    const contact = String(form.get('contact') ?? '').trim();
    const interest = String(form.get('interest') ?? '').trim();
    const details = String(form.get('details') ?? '').trim();
    const subject = encodeURIComponent(`Launch Line project inquiry - ${business || name}`);
    const body = encodeURIComponent([
      `Name: ${name}`,
      `Business: ${business}`,
      `Phone or email: ${contact}`,
      `Interested in: ${interest}`,
      '',
      details
    ].join('\n'));

    setStatus('Opening your email app with the project details.');
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-intro">
        <p className="eyebrow">Start a project</p>
        <h2 id="contact-title">Tell us where the handoff breaks.</h2>
        <p>We will identify the smallest useful launch, define the ownership, and give you a clear setup price before work begins.</p>
        <a className="contact-phone" href={phoneHref}><Phone aria-hidden="true" /><span><small>Call Launch Line</small>{phoneDisplay}</span></a>
        <p className="contact-location">Sarasota / Fruitville / Lakewood Ranch / Bradenton<br />Serving businesses throughout Florida and remotely.</p>
      </div>
      <form className="inquiry-form" onSubmit={submit}>
        {recommendation && (
          <div className="inquiry-recommendation">
            <Check size={18} aria-hidden="true" />
            <span><small>Selected starting point</small><strong>{recommendation.name} / ${recommendation.price.toLocaleString()}</strong></span>
          </div>
        )}
        <div className="field-row">
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Business<input name="business" autoComplete="organization" required /></label>
        </div>
        <label>Phone or email<input name="contact" autoComplete="email" required /></label>
        <label>What should we improve first?
          <select name="interest" value={interest} onChange={(event) => setInterest(event.target.value)}>
            {recommendation && <option>{recommendation.name}</option>}
            <option>Website and lead response</option>
            <option>Missed calls and follow-up</option>
            <option>Booking and reminders</option>
            <option>Reviews and Google presence</option>
            <option>Workflow automation</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label>What is happening now?<textarea name="details" rows={5} required placeholder="Briefly describe the current process and where leads or time are being lost." /></label>
        <button className="button button-dark form-submit" type="submit">Send project brief <ArrowUpRight size={19} aria-hidden="true" /></button>
        <p className="form-note" aria-live="polite">{status || 'Your brief opens as a prepared email to Launch Line Digital.'}</p>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <img src={`${baseUrl}launch-line-digital.png`} alt="Launch Line Digital" />
        <p>Websites and business systems, designed to work together.</p>
      </div>
      <div>
        <strong>Launch Line Digital</strong>
        <span>Diesen Enterprise LLC</span>
        <a href={phoneHref}>{phoneDisplay}</a>
      </div>
      <div>
        <strong>Company</strong>
        <button type="button" onClick={() => scrollToSection('services')}>Services</button>
        <button type="button" onClick={() => scrollToSection('pricing')}>Pricing</button>
        <a href={`${baseUrl}privacy.html`}>Privacy</a>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Diesen Enterprise LLC. All rights reserved.</p>
    </footer>
  );
}

export default function App() {
  const [recommendation, setRecommendation] = useState<Offer | null>(null);

  const chooseRecommendation = (offer: Offer) => {
    setRecommendation(offer);
    window.setTimeout(() => scrollToSection('contact'), 0);
  };

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Capabilities />
        <FitCheck onChoose={chooseRecommendation} />
        <SystemSection />
        <ProductProof />
        <Pricing />
        <Process />
        <Faq />
        <ProjectInquiry recommendation={recommendation} />
      </main>
      <Footer />
    </>
  );
}
