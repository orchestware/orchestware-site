import { prototypeMailto } from '@/config/siteConfig';

/** Request a Free Prototype. */
export default function Prototype() {
  return (
    <section id="sample" aria-labelledby="sample-title">
      <h2 id="sample-title">
        Request a <mark>Free</mark> Prototype
      </h2>
      <p className="hook">
        What if you could click through your solution before spending anything
        on it?
      </p>
      <p>
        Email us the task that eats your time, or the software you wish you had.
        We’ll build a prototype around your requirement and send you a link to
        it, hosted by us, so you can open it online, try the flow and share it
        with your team.
      </p>
      <p>Like it? We build the real thing together. Not for you? You owe nothing.</p>
      <p style={{ marginTop: 32 }}>
        <a className="btn" href={prototypeMailto}>
          Email Us for Your Free Prototype
        </a>{' '}
        <a className="btn ghost" href="#contact">
          Use the Contact Form
        </a>
      </p>
      <p className="fine">
        For qualified business enquiries, one per business. It covers one
        workflow with sample data, as a preview to explore, not finished
        software.
      </p>
    </section>
  );
}
