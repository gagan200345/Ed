import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiPlus } from "react-icons/fi";
import Catalog from "../Components/Catalog";
import Tour from "../Components/Tour";
import Steps from "../Components/Steps";
import Finish from "../Components/Finish";

const faq = [
  [
    "What should I send to get started?",
    "Tell us who will use the site, what they need to do and when you want to launch. If you have an existing site, include its address.",
  ],
  [
    "Can you update a website we already use?",
    "Yes. We start with the parts your customers find difficult, such as a slow catalogue or a long enquiry form, and agree on which pages and integrations to keep.",
  ],
  [
    "What does a starting price include?",
    "The starting price is a guide for a basic scope. The number of pages, custom features and integrations affect the final estimate. We confirm those details before work starts.",
  ],
  [
    "Can we review the site before launch?",
    "Yes. You’ll get a preview to check the content, try the main customer journey and test it on your own devices before publishing.",
  ],
];

export default function Home() {
  return (
    <main>
      <Tour />
      <section className="wrap block featured">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Our services</div>
            <h2>What we can build for you</h2>
          </div>
          <Link className="link" to="/service">
            All services <FiArrowRight />
          </Link>
        </div>
        <Catalog preview />
      </section>
      <Steps />
      <section className="wrap block split">
        <div>
          <div className="eyebrow">FAQ</div>
          <h2>Before we start</h2>
          <Link to="/contact" className="link space">
            Ask a question <FiArrowUpRight />
          </Link>
        </div>
        <div className="faq">
          {faq.map(([q, a]) => (
            <details key={q} name="faq">
              <summary>
                {q}
                <FiPlus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Finish />
    </main>
  );
}
