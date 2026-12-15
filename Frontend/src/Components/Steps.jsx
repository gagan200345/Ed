import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiPlus, FiCheckCircle } from "react-icons/fi";
import team from "../assets/team.webp";
const stages = [
  [
    "Define the scope",
    "We start with a task your customers need to complete. Together we agree on the pages, features, timeline and budget.",
    "Project brief and estimate",
  ],
  [
    "Review the design",
    "Try the main screens on your phone and computer. Your feedback shapes the layout before we build the full site.",
    "Clickable prototype",
  ],
  [
    "Build and test",
    "We connect the forms, data and admin tools. You can test a working version using sample orders or enquiries.",
    "Working preview",
  ],
  [
    "Launch and hand over",
    "We publish the approved site on your domain and show your team how to make routine updates.",
    "Live site and handover guide",
  ],
];
export default function Steps() {
  const [active, setActive] = useState(0);
  return (
    <section className="wash">
      <div className="wrap block steps">
        <figure>
          <img
            src={team}
            width="1536"
            height="1024"
            loading="lazy"
            alt="Illustration of a design review around a laptop"
          />
        </figure>
        <div>
          <div className="eyebrow">How we work</div>
          <h2>From brief to launch</h2>
          <div className="step-list">
            {stages.map(([title, description, result], i) => (
              <div className="step" key={title}>
                <button
                  aria-expanded={active === i}
                  aria-controls={"stage-" + i}
                  onClick={() => setActive(active === i ? -1 : i)}
                >
                  <span>0{i + 1}</span>
                  {title}
                  <FiPlus />
                </button>
                <div hidden={active !== i} id={"stage-" + i}>
                  <p>{description}</p>
                  <strong>
                    <FiCheckCircle />
                    {result}
                  </strong>
                </div>
              </div>
            ))}
          </div>
          <Link to="/about" className="link space">
            Meet the studio <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
