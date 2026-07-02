import { Link } from "react-router-dom";
import Schematic from "../components/Schematic";
import { solutions, steps } from "../data/solutions";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">XYZ · Software engineering studio · Addis Ababa</p>
            <h1 className="display">
              We build the systems your company <span className="accent">runs on</span>.
            </h1>
            <p className="sub">
              ERP platforms, loan origination for banks, payments on
              Ethiopia&apos;s rails, analytics — designed for your workflows,
              built by one accountable team in Addis Ababa, and kept running
              after launch.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Start a project <span className="arrow">→</span>
              </Link>
              <Link to="/solutions" className="btn btn-ghost">
                See solutions
              </Link>
            </div>
            <div className="hero-meta">
              <div className="m"><b>40+</b>SYSTEMS SHIPPED</div>
              <div className="m"><b>12</b>INDUSTRIES SERVED</div>
              <div className="m"><b>99.98%</b>AVG UPTIME</div>
            </div>
          </div>
          <Schematic />
        </div>
      </section>

      {/* Solutions */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Solutions catalog</p>
            <h2>Six ways we take operational pain off your plate</h2>
            <p className="lede">
              Every engagement ships a working system — not a slide deck.
              Start with the one that hurts most.
            </p>
          </div>
          <div className="sol-grid">
            {solutions.map((s) => (
              <Link key={s.code} to={`/solutions#${s.slug}`} className="sol-card">
                <span className="sol-code">{s.code}</span>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <span className="more">
                  Details <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How we work</p>
            <h2>From first meeting to a system in production</h2>
          </div>
          <div className="process-list">
            {steps.map((s) => (
              <div className="step" key={s.n}>
                <span className="n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case study */}
      <section className="section">
        <div className="wrap">
          <div className="case-band">
            <div>
              <p className="eyebrow">Selected work · Ethiopian private bank</p>
              <h2>
                Loan decisions in hours instead of weeks — with a cleaner audit
                trail than before
              </h2>
              <p>
                We replaced a paper-and-email lending process with a loan
                origination system covering intake, Fayda-verified KYC,
                ML-assisted credit scoring and maker-checker approvals mapped
                to NBE directives. The credit team kept full control of the
                policy; the system took over the chasing.
              </p>
            </div>
            <div className="case-stats">
              <div className="stat">
                <b>86%</b>
                <span>Faster time to decision</span>
              </div>
              <div className="stat">
                <b>3×</b>
                <span>Application volume handled</span>
              </div>
              <div className="stat">
                <b>0</b>
                <span>Findings in the next audit</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">What you can expect</p>
            <h2>Boring reliability, on purpose</h2>
          </div>
          <div className="prin-grid">
            <div className="prin">
              <h3>Built around your operators</h3>
              <p>
                We design with the people who will use the system daily. If the
                credit officer can't work faster with it, we haven't finished.
              </p>
            </div>
            <div className="prin">
              <h3>Auditable by default</h3>
              <p>
                Every decision logged, every change versioned. NBE-regulated
                institutions are our home ground, not an edge case.
              </p>
            </div>
            <div className="prin">
              <h3>Ours until it's yours</h3>
              <p>
                We run what we ship — monitoring, on-call, improvements — or
                hand it over cleanly with documentation your team can live in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="wrap cta-inner">
          <p className="eyebrow">Next step</p>
          <h2 style={{ marginTop: 14 }}>
            Tell us the workflow that hurts. We'll scope the fix in two weeks.
          </h2>
          <p>
            A short call, then a fixed-scope discovery. You get a plan and a
            price for the first milestone — use it with us or without us.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Start a project <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
