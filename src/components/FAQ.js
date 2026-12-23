/**
 * FAQ. Native <details>/<summary>: keyboard accessible with no JavaScript.
 */
const faqs = [
  ['Is the prototype really free?', 'Yes, for qualified business enquiries: one per business, with no obligation. It is a small clickable preview of one workflow using sample data, not finished or production-ready software.'],
  ['Who owns the code?', 'Ownership, source-code access, documentation and handover responsibilities are defined in the project agreement. Once the agreed payment and delivery terms are fulfilled, you receive the ownership rights specified in that agreement.'],
  ['How is pricing decided?', 'We estimate from scope, technical complexity, integrations and delivery requirements. You receive a written proposal with deliverables, milestones and pricing before development begins.'],
  ['How do we work across time zones?', 'We work remotely and welcome clients in the USA, UAE and Europe. Meeting windows and delivery updates are agreed at the start.'],
  ['What happens to my data in AI workflows?', 'We assess the data involved, the AI provider and its data-handling terms before implementation. Access is restricted to what the workflow requires, with human review where an incorrect result matters.'],
  ['Do I need to replace my existing software?', 'Not necessarily. We evaluate available APIs and build additional capabilities around your current systems wherever technically feasible.'],
  ['Do you provide support after launch?', 'Yes. Maintenance can be agreed separately, including monitoring, bug fixes, updates and planned improvements. Coverage and response expectations are defined first.'],
];

export { faqs };

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Questions clients ask</h2>
      {faqs.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
