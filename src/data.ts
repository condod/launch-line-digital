export interface Offer {
  name: string;
  family: 'Quick win' | 'Connected system' | 'Website system';
  price: number;
  care: number;
  timeline: string;
  outcome: string;
}

export const offers: Offer[] = [
  {
    name: 'Google Review QR Starter',
    family: 'Quick win',
    price: 149,
    care: 0,
    timeline: '1-2 business days',
    outcome: 'A permanent, neutral review request path with branded QR assets and staff handoff.'
  },
  {
    name: 'Booking & Reminder Setup',
    family: 'Quick win',
    price: 349,
    care: 39,
    timeline: '2-3 business days',
    outcome: 'Self-booking, intake, confirmations, and reminders without manual scheduling.'
  },
  {
    name: 'Missed-Call Text-Back Setup',
    family: 'Quick win',
    price: 499,
    care: 49,
    timeline: '3-5 business days',
    outcome: 'An approved response and owner alert after a missed business call.'
  },
  {
    name: 'Quote Follow-Up Autopilot',
    family: 'Quick win',
    price: 599,
    care: 49,
    timeline: '3-5 business days',
    outcome: 'Timed estimate follow-up that stops automatically on reply or close.'
  },
  {
    name: 'Review Repair + Google Growth',
    family: 'Connected system',
    price: 399,
    care: 49,
    timeline: '3-5 business days',
    outcome: 'Consistent review requests, profile cleanup, and a response workflow.'
  },
  {
    name: 'Workflow Automation Package',
    family: 'Connected system',
    price: 799,
    care: 79,
    timeline: '5-7 business days',
    outcome: 'Form routing, alerts, tasks, reminders, and pipeline updates from tested triggers.'
  },
  {
    name: 'Speed-to-Lead Growth System',
    family: 'Connected system',
    price: 1995,
    care: 129,
    timeline: '7-10 business days',
    outcome: 'Lead capture, fast acknowledgement, routing, quote follow-up, and review requests.'
  },
  {
    name: 'Website Foundation Package',
    family: 'Website system',
    price: 995,
    care: 49,
    timeline: '5-7 business days',
    outcome: 'A credible five-page web presence with lead capture, alerts, and local search foundations.'
  },
  {
    name: 'Trust-to-Conversion Package',
    family: 'Website system',
    price: 1295,
    care: 79,
    timeline: '7-10 business days',
    outcome: 'A proof-led website with consultation capture and basic measurement.'
  },
  {
    name: 'Conversion Website + Scheduling',
    family: 'Website system',
    price: 1495,
    care: 79,
    timeline: '7-10 business days',
    outcome: 'A booking-ready website with intake, confirmations, and reminders.'
  }
];
