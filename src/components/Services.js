/**
 * Intelligent Automation (primary service), "AI Solutions Beyond the
 * Examples", and the additional engineering services.
 *
 * Note: the original HTML placed the <ul> and the .beyond block inside a <p>.
 * Browsers auto-close that <p> before the list, so the rendered DOM is
 * <p/> <ul/> <div.beyond/>. That rendered structure is reproduced here as
 * valid markup, so the page looks identical.
 */
const capabilities = [
  'Intelligent document processing',
  'AI-powered information extraction',
  'Business data analysis and reporting',
  'Customer enquiry classification and routing',
  'CRM and e-commerce workflow automation',
  'Business intelligence summaries',
  'Multi-step operational workflows',
  'Human approval and exception handling',
];

const additional = [
  {
    title: 'Business Intelligence & AI Insights',
    text: 'Clearer visibility into operations, with summaries and reports that support better-informed decisions.',
  },
  {
    title: 'Custom Web Applications',
    text: 'The dashboards and portals where your team reviews, approves and acts on automated work.',
  },
  {
    title: 'Mobile Applications',
    text: 'Approvals, updates and field tasks, available wherever your people work.',
  },
  {
    title: 'Existing Software Enhancement & Integrations',
    text: 'Keep the software that works. We add modules and connect APIs, including around platforms such as Shopify and WooCommerce.',
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title">
      <h2 id="services-title">Intelligent Automation, Built Around Your Business</h2>
      <p>
        Aimed at less repetitive manual work, lower operational overhead, faster
        information processing and more consistent workflows.
      </p>
      <div className="cols">
        <div className="lead">
          <h3>AI Workflow Intelligence &amp; Automation</h3>
          <p>
            Our primary service. We design, build and integrate workflows that
            handle routine steps and pass exceptions to your team.
          </p>
          <ul>
            {capabilities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="beyond">
            <h4>AI Solutions Beyond the Examples</h4>
            <p>
              Every business has different challenges. The workflows above are
              examples of what we can build, not limitations on what we offer.
            </p>
            <p>
              Whether you need an AI-powered assistant, intelligent document
              processing, predictive insights, voice-based automation, custom AI
              agents, intelligent search, system integrations or a completely
              different AI-powered solution, we can explore the requirement and
              engineer an approach around your business.
            </p>
            <p>
              We don’t sell a fixed collection of AI products. We understand your
              business problem, assess what is feasible and engineer the
              appropriate solution.
            </p>
            <p>
              <a href="#contact">
                Have an AI idea that isn’t listed here? Let’s explore what can be
                built.
              </a>
            </p>
          </div>
        </div>
        {additional.map((s) => (
          <div key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
