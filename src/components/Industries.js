'use client';

import { useState } from 'react';

/**
 * "Where Automation Can Help": five industry tabs, each showing an example
 * workflow and who handles every step (software, AI agent or your team).
 */
const S = 'Software';
const A = 'AI agent';
const H = 'Your team';

const industries = [
  {
    name: 'Field service',
    steps: [
      ['A customer sends a job request', S],
      ['Details and urgency are extracted', A],
      ['Dispatcher approves the technician', H],
      ['Technician gets the job on mobile', S],
      ['Invoice is drafted from the job notes', A],
    ],
  },
  {
    name: 'E-commerce and wholesale',
    steps: [
      ['An order arrives by web, email or PDF', S],
      ['Line items are read and matched to stock', A],
      ['Unclear items are flagged for a person', H],
      ['Inventory and accounts are updated', S],
      ['Customer gets a status update', A],
    ],
  },
  {
    name: 'Freight and logistics',
    steps: [
      ['A shipment document arrives', S],
      ['Key fields are extracted', A],
      ['Mismatches are checked by a person', H],
      ['Shipment record is created', S],
      ['Client update is drafted', A],
    ],
  },
  {
    name: 'Healthcare and clinics',
    steps: [
      ['A patient enquiry arrives', S],
      ['It is classified and routed to the right desk', A],
      ['Staff confirm the appointment', H],
      ['Reminders are sent to the patient', S],
      ['Report details are extracted for staff review', A],
    ],
  },
  {
    name: 'Professional services',
    steps: [
      ['A client request arrives', S],
      ['It is classified and a reply is drafted', A],
      ['A consultant reviews and sends it', H],
      ['Client onboarding tasks are created', S],
      ['A progress report is prepared', A],
    ],
  },
];

export default function Industries() {
  const [k, setK] = useState(0);

  return (
    <section id="score" aria-labelledby="score-title">
      <h2 id="score-title">Where Automation Can Help</h2>
      <p>
        We work with your existing platforms, understand how your business
        operates and build the missing capabilities that make your systems more
        useful, connected and efficient.
      </p>
      <div className="tabs" role="group" aria-label="Choose an industry">
        {industries.map((ind, i) => (
          <button
            key={ind.name}
            type="button"
            className="btn"
            aria-pressed={i === k}
            aria-controls="rows"
            onClick={() => setK(i)}
          >
            {ind.name}
          </button>
        ))}
      </div>
      <div className="score" id="rows" aria-live="polite">
        {industries[k].steps.map(([task, who]) => (
          // Keyed by tab + step so rows remount and replay their slide-in
          // animation on every tab change, as in the original.
          <div className="row" key={`${k}-${task}`}>
            <span>{task}</span>
            <span className={who === H ? 'who you' : 'who'}>{who}</span>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 20 }}>
        These industries represent areas where our solutions can add value, not
        the limits of our work. We welcome AI and software requirements from
        businesses across different industries, provided we can create a
        meaningful and technically viable solution.
      </p>
    </section>
  );
}
