import device from "../assets/wander.webp";
import { useRef, useState } from "react";
import { FiPlay, FiX, FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const chapters = [
  [0, "Explore the studio"],
  [5, "Find a service"],
  [12, "Sign in"],
  [17, "Send your brief"],
  [24, "See what happens next"],
];

export default function Tour() {
  const modal = useRef(null);
  const player = useRef(null);
  const [current, setCurrent] = useState(0);
  function play(start) {
    const video = player.current;
    if (!modal.current.open) modal.current.showModal();
    if (!video.getAttribute("src")) video.src = "/studio-tour.mp4";
    video.currentTime = start;
    video.play().catch(() => {
      /* The native play button remains available. */
    });
  }
  return (
    <>
      <section className="hero night">
        <div className="wrap hero-grid">
          <div className="pitch">
            <div className="eyebrow">Independent web studio</div>
            <h1>
              Websites people
              <br />
              <span className="gradient">love to use.</span>
            </h1>
            <p className="lead">
              We design and build websites, online stores and web apps that help
              customers find you and take the next step.
            </p>
            <div className="actions">
              <Link className="btn" to="/service">
                Explore services <FiArrowRight />
              </Link>
              <button className="tour-link" onClick={() => play(0)}>
                <i>
                  <FiPlay />
                </i>{" "}
                Watch tour <small>0:30</small>
              </button>
            </div>
          </div>
          <div className="device">
            <img
              className="hero-img"
              src={device}
              alt="Travel website concept on desktop and mobile"
              width="1402"
              height="1122"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>
      <dialog
        ref={modal}
        className="tour-dialog"
        aria-labelledby="video-title"
        onClose={() => player.current.pause()}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="night">
          <div className="between">
            <h2 id="video-title">How Web Studio works</h2>
            <button
              className="icon-btn"
              aria-label="Close video"
              onClick={() => modal.current.close()}
            >
              <FiX />
            </button>
          </div>
          <video
            ref={player}
            aria-label="A 30-second walkthrough with on-screen instructions and background music"
            controls
            playsInline
            preload="none"
            onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
          >
            <track
              kind="captions"
              src="/studio-tour.vtt"
              srcLang="en"
              label="English"
            />
          </video>
          <div className="chapters">
            {chapters.map(([time, title], i) => (
              <button
                type="button"
                key={time}
                aria-current={
                  current >= time && current < (chapters[i + 1]?.[0] ?? 31)
                    ? "step"
                    : undefined
                }
                onClick={() => play(time)}
              >
                <small>0:{String(time).padStart(2, "0")}</small>
                {title}
              </button>
            ))}
          </div>
          <div className="between">
            <small>Walkthrough with sample data</small>
            <Link to="/service" className="link">
              View services <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
