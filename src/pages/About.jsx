export default function About() {
  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">About XYZ</p>
          <h1 className="display">A studio for software that has to work</h1>
          <p>
            We're engineers, designers and former operators who build the
            systems companies depend on daily — and stay accountable for them
            after launch.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="wrap about-cols">
          <div>
            <p className="big">
              Most business software fails quietly: shipped, demoed, then
              worked around. We started XYZ to build the other kind — the
              system people open first thing in the morning because their day
              runs through it.
            </p>
          </div>
          <div>
            <p className="muted">
              That standard changes how we work. We spend time with the people
              who will actually use the software — credit officers, warehouse
              leads, finance controllers — before a line of code is written.
              We ship in small increments so problems surface early. And we
              keep running what we build, because a system's real test starts
              the day after launch.
            </p>
            <p className="muted">
              Our home ground is operational and regulated software: ERP,
              lending, payments, reporting. The domains where "mostly correct"
              isn't correct, and where a clean audit trail is a feature, not a
              chore.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">At a glance</p>
            <h2>The facts</h2>
          </div>
          <div className="fact-table">
            <div className="fact-row">
              <span className="k">Founded</span>
              <span>2021, by three engineers who kept getting asked to "fix the system"</span>
            </div>
            <div className="fact-row">
              <span className="k">Team</span>
              <span>18 people — engineering, product design, data, and delivery</span>
            </div>
            <div className="fact-row">
              <span className="k">Focus</span>
              <span>Operational systems: ERP, loan origination, payments, analytics, integration</span>
            </div>
            <div className="fact-row">
              <span className="k">Clients</span>
              <span>Banks, lenders, distributors and manufacturers across four markets</span>
            </div>
            <div className="fact-row">
              <span className="k">Stack</span>
              <span>Pragmatic and boring where it counts; modern where it pays — chosen per project, documented always</span>
            </div>
            <div className="fact-row">
              <span className="k">Promise</span>
              <span>Working software every few weeks, and an answer when you call</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
