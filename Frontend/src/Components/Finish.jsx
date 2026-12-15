import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
export default function Finish() {
  return (
    <div className="wrap">
      <section className="end-banner night">
        <div>
          <div className="eyebrow">Start a conversation</div>
          <h2>What would you like to build?</h2>
        </div>
        <Link className="btn" to="/contact">
          Start a project <FiArrowUpRight />
        </Link>
      </section>
    </div>
  );
}
