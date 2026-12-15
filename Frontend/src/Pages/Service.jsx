import { useAuth } from "../store/auth";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { useState } from "react";
import Catalog from "../Components/Catalog";

export default function Service() {
  const [goal, setGoal] = useState(0);
  const goals = [
    [
      "Get more enquiries",
      "Business website",
      "I want visitors to discover my services and send a detailed enquiry.",
    ],
    [
      "Sell online",
      "Online store",
      "I need a product catalogue, a cart and a way to manage orders.",
    ],
    [
      "Simplify daily work",
      "Custom web app",
      "I want to replace a manual process with a web app for my team.",
    ],
  ];
  const { services } = useAuth();
  const match = services.find(
    (item) =>
      item.service.trim().toLowerCase() === goals[goal][1].toLowerCase(),
  );
  return (
    <main>
      <section className="night band">
        <div className="wrap">
          <div className="eyebrow">Services</div>
          <h1>
            Find the right <span className="gradient">service.</span>
          </h1>
          <p className="lead">
            Compare options and starting prices. Select a service to include it
            in your project enquiry.
          </p>
        </div>
      </section>
      <div className="wrap block service-list">
        <Catalog />
        <div className="service-guide space">
          <div>
            <div className="eyebrow">Project planner</div>
            <h2>Where should I start?</h2>
            <div
              className="filters space"
              role="group"
              aria-label="Business goal"
            >
              {goals.map(([name], i) => (
                <button
                  onClick={() => setGoal(i)}
                  key={name}
                  aria-pressed={goal === i}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div aria-live="polite" key={goal}>
            <h3>{goals[goal][1]}</h3>
            <p>{goals[goal][2]}</p>
            <Link
              to="/contact"
              state={{ service: match?.service, brief: goals[goal][2] }}
              className="link"
            >
              Use this brief <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
