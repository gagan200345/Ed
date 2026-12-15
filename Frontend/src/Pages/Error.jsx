import { FiCompass } from "react-icons/fi";
import { Link } from "react-router-dom";
export default function ErrorPage() {
  return (
    <main className="wrap block centered">
      <FiCompass className="compass" />
      <div className="eyebrow">404</div>
      <h1>Page not found</h1>
      <p className="lead">Check the address or choose a page below.</p>
      <div className="actions">
        <Link className="btn" to="/">
          Return home
        </Link>
        <Link className="btn outline" to="/contact">
          Contact us
        </Link>
      </div>
    </main>
  );
}
