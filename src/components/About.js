import siteConfig from '@/config/siteConfig';

/** About the founder. */
export default function About() {
  const { founder, brandName } = siteConfig;
  return (
    <section id="about" aria-labelledby="about-title">
      <h2 id="about-title">Work Directly With Your Engineer</h2>
      <p>
        I’m the founder of {brandName}. For over five years I’ve built and
        maintained business software, including the kind of web and mobile
        applications that companies and their customers use every day.
      </p>
      <p>
        I also build AI-powered automation, with project experience in reading
        documents and turning them into usable data. Whether your answer is an
        automated workflow, an internal system, an app or a connection between
        tools you already have, I can design it, build it and look after it.
      </p>
      <p>
        My approach to software has always started beyond the code. I believe in
        understanding the business, questioning assumptions, designing the right
        architecture and building systems that remain reliable as they grow. You
        can expect clear scope and straightforward communication.
      </p>
      <p>
        I use AI as an engineering multiplier, not as a replacement for
        engineering judgement. Specialised AI agents assist throughout research,
        implementation and testing, while I remain responsible for architecture,
        technical decisions, code review and delivery.
      </p>
      <p>
        At {brandName}, you work directly with the engineer responsible for
        shaping and delivering your solution.
      </p>
      <p className="quote">
        {founder.name}
        <br />
        <small>{founder.title}</small>
      </p>
    </section>
  );
}
