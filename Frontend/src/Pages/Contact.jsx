import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowRight, FiCheckCircle, FiSend, FiLock } from "react-icons/fi";
import { useAuth } from "../store/auth";
import { readResponse, postJSON, friendlyError } from "../api";

export default function Contact() {
  const { token, user, services, loadingUser, profileError } = useAuth();
  const { state } = useLocation();
  const navigate = useNavigate();
  const service = state?.service || "";
  function setService(value) {
    navigate("/contact", {
      replace: true,
      state: { service: value, brief: state?.brief },
    });
  }
  const [message, setMessage] = useState(state?.brief || "");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const next = { next: "/contact", service, brief: state?.brief };
  const options = [
    ...new Set(
      [...services.map((item) => item.service), service].filter(Boolean),
    ),
  ];

  async function submit(event) {
    event.preventDefault();
    if (!user || busy) return;
    if (!message.trim()) return setError("Please describe your project.");
    const contactData = {
      username: user.username,
      email: user.email,
      message: (service ? `Service: ${service}\n\n` : "") + message.trim(),
    };
    setBusy(true);
    setError("");
    try {
      const response = await fetch(
        "https://ed-backend-r5j2.onrender.com/api/auth/contact",
        postJSON(contactData),
      );
      await readResponse(response);
      setSent(true);
      setMessage("");
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="contact wash">
      <div className="wrap block contact-grid">
        <div className="contact-copy">
          <div className="eyebrow">Project enquiry</div>
          <h1>
            Tell us about
            <br />
            <span className="accent">your project.</span>
          </h1>
          <p className="lead">
            A few details are enough to start. We’ll use your brief to
            understand the scope and follow up by email.
          </p>
          <ul>
            {[
              "What should your customers be able to do?",
              "Do you have an existing website?",
              "Is there a target launch date?",
            ].map((q) => (
              <li key={q}>
                <FiCheckCircle />
                {q}
              </li>
            ))}
          </ul>
        </div>
        <section className="panel">
          {sent ? (
            <div className="form sent" role="status">
              <span className="tile">
                <FiCheckCircle />
              </span>
              <h2>Enquiry sent</h2>
              <p>
                Your message reached the studio. We have your contact email,{" "}
                {user?.email}.
              </p>
              <button
                className="btn outline"
                onClick={() => {
                  setSent(false);
                  setService("");
                }}
              >
                Send another enquiry
              </button>
            </div>
          ) : loadingUser ? (
            <p role="status">Loading your account…</p>
          ) : !token || !user ? (
            <div className="form">
              <span className="tile">
                <FiLock />
              </span>
              <h2>Continue with your account</h2>
              {state?.brief && <blockquote>{state.brief}</blockquote>}
              {profileError && (
                <p role="alert" className="failure">
                  {profileError}
                </p>
              )}
              <p>
                Sign in or create an account so the studio knows where to reply.
              </p>
              {options.length > 0 && (
                <label>
                  Service
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option value="">General enquiry</option>
                    {options.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
              )}
              <Link className="btn" to="/login" state={next}>
                Sign in to continue <FiArrowRight />
              </Link>
              <Link className="btn outline" to="/register" state={next}>
                Create account
              </Link>
            </div>
          ) : (
            <form className="form" onSubmit={submit}>
              <h2>Project brief</h2>
              <div className="who">
                <strong>{user.username}</strong>
                <small>{user.email}</small>
              </div>
              <label>
                Service
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option value="">General enquiry</option>
                  {options.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Message
                <textarea
                  rows={6}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe what you would like to build…"
                />
              </label>
              <div className="brief-help">
                <div className="between">
                  <small>Include a prompt</small>
                  <small>{message.length} characters</small>
                </div>
                <div className="actions">
                  {[
                    ["Goals", "My main goal is "],
                    ["Timeline", "I’d like to launch by "],
                    ["Existing site", "My current website is "],
                  ].map(([name, line]) => (
                    <button
                      className="prompt"
                      type="button"
                      key={name}
                      disabled={message.includes(line)}
                      onClick={(e) => {
                        const field =
                          e.currentTarget.form.querySelector("textarea");
                        setMessage(
                          (old) => (old.trim() ? old.trim() + "\n" : "") + line,
                        );
                        field.focus();
                      }}
                    >
                      + {name}
                    </button>
                  ))}
                </div>
              </div>
              {error && (
                <p role="alert" className="failure">
                  {error}
                </p>
              )}
              <button className="btn" disabled={busy}>
                {busy ? "Sending…" : "Send enquiry"} <FiSend />
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
