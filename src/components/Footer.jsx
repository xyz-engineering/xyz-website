import { Link } from "react-router-dom";
import { Logo } from "./Nav";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <Logo />
          <p className="tag">
            Operational software for companies that run on it. Designed, built
            and kept running by one accountable team in Addis Ababa.
          </p>
        </div>
        <div>
          <h4>Solutions</h4>
          <ul>
            <li><Link to="/solutions#erp">ERP platforms</Link></li>
            <li><Link to="/solutions#loan-origination">Loan origination</Link></li>
            <li><Link to="/solutions#payments">Payments</Link></li>
            <li><Link to="/solutions#analytics">Analytics</Link></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/about">How we work</Link></li>
            <li><Link to="/contact">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:hello@xyz.example">hello@xyz.example</a></li>
            <li>Bole, Addis Ababa</li>
            <li><Link to="/contact">Start a project</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} XYZ TECHNOLOGIES · ADDIS ABABA, ETHIOPIA</span>
        <span>BUILT TO BE RUN ON</span>
      </div>
    </footer>
  );
}
