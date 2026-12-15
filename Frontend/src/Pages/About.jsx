import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiCheckCircle,
  FiUsers,
  FiSettings,
  FiSmartphone,
} from "react-icons/fi";
import team from "../assets/team.webp";
import Finish from "../Components/Finish";

const examples = [
  {
    name: "Online store",
    title: "Keep orders organised",
    customer:
      "Browse products, add items to a cart and review an order before sending it.",
    team: "See the order details, update availability and track what still needs to ship.",
    features: ["Product catalogue", "Cart and checkout", "Order management"],
  },
  {
    name: "Business website",
    title: "Turn visits into enquiries",
    customer:
      "Compare services, choose one and send a project brief without retyping the service name.",
    team: "Search incoming enquiries by email or message and follow up with the right customer.",
    features: ["Service listings", "Enquiry form", "Admin inbox"],
  },
  {
    name: "Client portal",
    title: "Put project updates in one place",
    customer:
      "Sign in, review the latest work and share feedback on a milestone.",
    team: "Organise files, publish updates and see which milestones still need approval.",
    features: ["Account access", "Project timeline", "Feedback and approvals"],
  },
];

export default function About() {
  const [choice, setChoice] = useState(1);
  const example = examples[choice];
  return (
    <main>
      <section className="hero night">
        <div className="wrap hero-grid about-hero">
          <div>
            <div className="eyebrow">About Web Studio</div>
            <h1>
              Design around
              <br />
              <span className="gradient">real tasks.</span>
            </h1>
            <p className="lead">
              We’re a web design and development studio. Before we draw a single
              screen, we ask what your customer wants to do and what your team
              needs to see next.
            </p>
            <div className="actions">
              <Link className="btn" to="/service">
                Explore services <FiArrowRight />
              </Link>
              <Link className="btn outline" to="/contact">
                Get in touch <FiArrowUpRight />
              </Link>
            </div>
          </div>
          <img
            className="hero-img"
            src={team}
            alt="An illustration of designers discussing a website layout"
            width="1536"
            height="1024"
          />
        </div>
      </section>
      <section className="wrap block">
        <div className="eyebrow">How we plan a website</div>
        <h2>One site, two perspectives</h2>
        <p className="lead">
          Choose a project type to see how customer actions connect to everyday
          work.
        </p>
        <div className="filters space" role="group" aria-label="Project type">
          {examples.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={choice === i}
              onClick={() => setChoice(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <article key={choice} className="example" aria-live="polite">
          <div>
            <h3>{example.title}</h3>
            <ul>
              {example.features.map((f) => (
                <li key={f}>
                  <FiCheckCircle />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="tile">
              <FiSmartphone />
            </span>
            <h3>For customers</h3>
            <p>{example.customer}</p>
          </div>
          <div>
            <span className="tile">
              <FiUsers />
            </span>
            <h3>For your team</h3>
            <p>{example.team}</p>
          </div>
        </article>
      </section>
      <section className="wash">
        <div className="wrap block split">
          <div>
            <div className="eyebrow">Working together</div>
            <h2>What you receive</h2>
            <Link to="/contact" className="link space">
              Discuss your project <FiArrowRight />
            </Link>
          </div>
          <div className="deliverables">
            <article>
              <FiCheckCircle />
              <div>
                <h3>A clear scope</h3>
                <p>
                  A list of pages and features, the delivery plan and an
                  estimate before development starts.
                </p>
              </div>
            </article>
            <article>
              <FiSmartphone />
              <div>
                <h3>A working preview</h3>
                <p>
                  Check the layout and try the most important tasks on a phone
                  and a laptop.
                </p>
              </div>
            </article>
            <article>
              <FiSettings />
              <div>
                <h3>A practical handover</h3>
                <p>
                  Get instructions for routine updates and a walkthrough of the
                  tools your team will use.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <Finish />
    </main>
  );
}
