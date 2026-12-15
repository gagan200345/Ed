import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowRight, FiEye, FiEyeOff } from "react-icons/fi";
import { readResponse, friendlyError } from "../api";
import { useAuth } from "../store/auth";
import layers from "../assets/studio-stack.webp";

export default function AccountForm({ signup = false, request }) {
  const { storeTokenInLocalStorage } = useAuth();
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { state } = useLocation();
  const navigate = useNavigate();
  const target =
    state?.next === "/contact"
      ? "/contact"
      : state?.next === "/admin"
        ? "/admin"
        : "/";

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    fields.email = fields.email.trim();
    if (signup) {
      fields.username = fields.username.trim();
      fields.phone = fields.phone.trim();
      if (fields.username.length < 3)
        return setError("Enter at least three characters for your name.");
    }
    setBusy(true);
    setError("");
    try {
      const data = await readResponse(await request(fields));
      storeTokenInLocalStorage(data.token);
      navigate(target, {
        replace: true,
        state: { service: state?.service, brief: state?.brief },
      });
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="wash account">
      <div className="wrap">
        <div className="auth-shell">
          <aside className="night">
            <div className="eyebrow">Client access</div>
            <h2>
              {signup ? "Start with" : "Pick up where"}
              <br />
              <span className="gradient">
                {signup ? "a brief." : "you left off."}
              </span>
            </h2>
            <p>
              {state?.service
                ? `Continue your enquiry about ${state.service}.`
                : "Sign in to share a project brief with the studio."}
            </p>
            <img src={layers} alt="" width="1402" height="1122" />
          </aside>
          <form
            className="form"
            onSubmit={submit}
            onInput={(e) => {
              const fields = Array.from(
                e.currentTarget.querySelectorAll("input"),
              );
              setProgress(
                fields.filter((input) => input.validity.valid).length,
              );
            }}
          >
            <div>
              <h1>{signup ? "Create an account" : "Welcome back"}</h1>
              <p>
                {signup
                  ? "Use your details to get started."
                  : "Sign in with your email and password."}
              </p>
            </div>
            {signup && (
              <div className="meter">
                <small>{progress} of 4 fields complete</small>
                <div>
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className={progress > i ? "filled" : ""} />
                  ))}
                </div>
              </div>
            )}
            {signup && (
              <label>
                Full name
                <input
                  name="username"
                  autoComplete="name"
                  placeholder="Your name"
                  minLength={3}
                  maxLength={50}
                  required
                />
              </label>
            )}
            <label>
              Email address
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                maxLength={100}
              />
            </label>
            {signup && (
              <label>
                Phone number
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10,15}"
                  title="Enter 10 to 15 digits"
                  placeholder="10–15 digits"
                  required
                />
              </label>
            )}
            <div>
              <label htmlFor="password">Password</label>
              <div className="password">
                <input
                  name="password"
                  id="password"
                  type={show ? "text" : "password"}
                  minLength={6}
                  autoComplete={signup ? "new-password" : "current-password"}
                  placeholder={
                    signup ? "At least 6 characters" : "Your password"
                  }
                  required
                />
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={show ? "Hide password" : "Show password"}
                  onClick={() => setShow(!show)}
                >
                  {show ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>
            {signup && (
              <small className="hint">
                Use at least 6 characters for your password.
              </small>
            )}
            {error && (
              <p className="failure" role="alert">
                {error}
              </p>
            )}
            <button className="btn" disabled={busy}>
              {busy ? "Please wait…" : signup ? "Create account" : "Sign in"}{" "}
              <FiArrowRight />
            </button>
            <p className="form-end">
              {signup ? "Already have an account?" : "New to Web Studio?"}{" "}
              <Link
                state={state}
                className="link"
                to={signup ? "/login" : "/register"}
              >
                {signup ? "Sign in" : "Sign up"}
              </Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
