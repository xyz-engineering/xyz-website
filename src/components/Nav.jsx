import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
        <path
          d="M9 9 L16 16 L23 9 M16 16 L16 24"
          stroke="#2C52F5"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Logo() {
  return (
    <Link to="/" className="logo">
      <LogoMark />
      XYZ
    </Link>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Logo />
        <button
          className="nav-burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "✕" : "☰"}
        </button>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/" end className="nav-link" onClick={close}>
            Home
          </NavLink>
          <NavLink to="/solutions" className="nav-link" onClick={close}>
            Solutions
          </NavLink>
          <NavLink to="/about" className="nav-link" onClick={close}>
            About
          </NavLink>
          <NavLink to="/contact" className="nav-link" onClick={close}>
            Contact
          </NavLink>
          <Link to="/contact" className="btn btn-primary nav-cta" onClick={close}>
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
}
