import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { solutions } from "../data/solutions";

export default function Solutions() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Solutions</p>
          <h1 className="display">
            Systems we design, build and run
          </h1>
          <p>
            Each solution below is a system we've shipped before — adapted to
            your policies, your data and your people, never the other way
            around.
          </p>
        </div>
      </div>

      <div className="wrap">
        {solutions.map((s) => (
          <section
            key={s.code}
            id={s.slug}
            className="sol-detail"
            style={{ scrollMarginTop: "84px" }}
          >
            <div>
              <span className="sol-code">{s.code}</span>
              <h2>{s.name}</h2>
              <p className="desc">{s.long}</p>
              <div style={{ marginTop: 22 }}>
                <Link to="/contact" className="btn btn-ghost">
                  Discuss {s.code} <span className="arrow">→</span>
                </Link>
              </div>
            </div>
            <div className="cap-list">
              {s.capabilities.map((c) => (
                <div className="cap" key={c}>
                  {c}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
