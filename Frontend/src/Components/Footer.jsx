import { Link, useLocation } from "react-router-dom";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { useAuth } from "../store/auth";
import { Brand } from "./Navbar";

export default function Footer() {
  const { pathname, state } = useLocation();
  const from =
    pathname === "/contact"
      ? { next: "/contact", service: state?.service, brief: state?.brief }
      : undefined;
  const { token, user } = useAuth();
  return (
    <footer className="footer night">
      <div className="wrap">
        <div className="footer-body">
          <div>
            <Brand />
            <p>Websites, online stores and web apps for growing businesses.</p>
          </div>
          <div>
            <h3>Studio</h3>
            <Link to="/about">About us</Link>
            <Link to="/service">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h3>Account</h3>
            {user?.isAdmin && <Link to="/admin">Dashboard</Link>}
            {token ? (
              <Link to="/logout">Sign out</Link>
            ) : (
              <>
                <Link to="/login" state={from}>
                  Sign in
                </Link>
                <Link to="/register" state={from}>
                  Sign up
                </Link>
              </>
            )}
          </div>
          <div>
            <h3>Have a project in mind?</h3>
            <Link to="/contact" className="link">
              Send a brief <FiArrowUpRight />
            </Link>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} Web Studio</span>
          <button onClick={() => window.scrollTo(0, 0)}>
            Back to top <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
