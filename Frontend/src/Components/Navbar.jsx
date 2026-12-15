import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiSun, FiMoon, FiArrowUpRight } from "react-icons/fi";
import { useAuth } from "../store/auth";

export function Brand() {
  return (
    <Link className="brand" to="/">
      <img width="35" height="35" alt="" src="/favicon.svg" />
      Web Studio<span>.</span>
    </Link>
  );
}

function ThemeSwitch() {
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === "dark",
  );
  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("studio-theme", theme);
    } catch {
      /* The current tab can still change theme. */
    }
    setDark(!dark);
  }
  const label = dark ? "Use light theme" : "Use dark theme";
  return (
    <button
      type="button"
      className="icon-btn switch"
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      {dark ? <FiSun /> : <FiMoon />}
    </button>
  );
}

function Menu() {
  const { token, user } = useAuth();
  const { pathname, state } = useLocation();
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const toggle = useRef(null);
  const close = () => setOpen(false);
  const from =
    pathname === "/contact"
      ? { next: "/contact", service: state?.service, brief: state?.brief }
      : ["/login", "/register"].includes(pathname)
        ? state
        : undefined;
  useEffect(() => {
    if (!open) return;
    function outside(event) {
      if (!wrap.current?.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div className="nav-inner wrap" ref={wrap}>
      <Brand />
      <ThemeSwitch />
      <button
        className="icon-btn burger"
        ref={toggle}
        aria-expanded={open}
        aria-controls="menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <FiX /> : <FiMenu />}
      </button>
      <div id="menu" className={open ? "menu shown" : "menu"}>
        <div className="nav-pages">
          {[
            ["/", "Home"],
            ["/about", "About"],
            ["/service", "Services"],
            ["/contact", "Contact"],
          ].map(([to, label]) => (
            <NavLink to={to} key={to} onClick={close}>
              {label}
            </NavLink>
          ))}
          {user?.isAdmin && (
            <NavLink to="/admin" onClick={close}>
              Dashboard
            </NavLink>
          )}
        </div>
        <div className="nav-account">
          {token ? (
            <Link to="/logout" className="btn outline" onClick={close}>
              Sign out
            </Link>
          ) : (
            <>
              <NavLink to="/login" state={from} onClick={close}>
                Sign in
              </NavLink>
              <Link to="/register" state={from} className="btn" onClick={close}>
                Sign up <FiArrowUpRight />
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const location = useLocation();
  return (
    <nav className="navbar night" aria-label="Main">
      <Menu key={location.key} />
    </nav>
  );
}
