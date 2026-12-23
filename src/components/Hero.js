import siteConfig from '@/config/siteConfig';
import HeroStage from './HeroStage';

/** Hero + service overview (the four headline capabilities). */
export default function Hero() {
  return (
    <div className="hero">
      <div>
        <h1>Make Your Business Work Smarter.</h1>
        <p>
          We design intelligent workflows that reduce repetitive work, connect
          your business systems and turn operational data into useful insights.
        </p>
        <a className="btn" href="#contact">
          Discuss Your Project
        </a>{' '}
        <a className="btn ghost" href="#work">
          Explore Our Work
        </a>
      </div>
      <HeroStage>
        <img
          className="mark"
          src={siteConfig.logos.hero}
          alt={`${siteConfig.brandName} logo`}
          width={120}
          height={120}
          fetchPriority="high"
        />
      </HeroStage>
      <div className="cols wide">
        <div className="first">
          <h3>AI Workflow Automation</h3>
          <p>
            Automate repetitive operational tasks, connect business systems and
            reduce manual intervention through intelligent workflows.
          </p>
        </div>
        <div>
          <h3>Business Intelligence &amp; AI Insights</h3>
          <p>
            Turn business data, documents and operational records into
            structured insights, summaries and decision-support information.
          </p>
        </div>
        <div>
          <h3>Custom Web Solutions</h3>
          <p>
            Build dashboards, customer portals and custom applications that
            extend existing systems and support unique workflows.
          </p>
        </div>
        <div>
          <h3>Mobile Business Solutions</h3>
          <p>
            Give customers, employees and field teams the tools and workflows
            they need through purpose-built mobile applications.
          </p>
        </div>
      </div>
    </div>
  );
}
