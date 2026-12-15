import ServiceArt from "./ServiceArt";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiShoppingBag,
  FiLayers,
  FiMonitor,
  FiLayout,
  FiSmartphone,
  FiSearch,
  FiSettings,
  FiX,
  FiRefreshCw,
  FiArrowRight,
} from "react-icons/fi";
import { useAuth } from "../store/auth";

const categoryIcons = {
  "E-commerce": FiShoppingBag,
  Design: FiLayout,
  Mobile: FiSmartphone,
  Web: FiMonitor,
  Support: FiSettings,
  Other: FiLayers,
};
function category(title) {
  if (/shop|store|commerce/i.test(title)) return "E-commerce";
  if (/design|\bui\b|\bux\b/i.test(title)) return "Design";
  if (/mobile|android|ios\b/i.test(title)) return "Mobile";
  if (/mainten|support|host|deploy/i.test(title)) return "Support";
  if (/web|app|frontend|backend|api|stack|development/i.test(title))
    return "Web";
  return "Other";
}

function ServiceInfo({ item, close }) {
  const dialog = useRef(null);
  const Icon = categoryIcons[category(item.service)];
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="detail-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div className="dialog-inner">
        <div className="between">
          <span className="tile">
            <Icon />
          </span>
          <button
            type="button"
            aria-label="Close details"
            className="icon-btn"
            onClick={close}
          >
            <FiX />
          </button>
        </div>
        <h2 id="detail-title">{item.service}</h2>
        <p>{item.description}</p>
        <div className="details-meta">
          {item.provider && (
            <div>
              <small>Provider</small>
              <strong>{item.provider}</strong>
            </div>
          )}
          <div>
            <small>{item.price ? "Starting from" : "Pricing"}</small>
            <strong>{item.price || "On request"}</strong>
          </div>
        </div>
        <Link
          className="btn wide"
          to="/contact"
          state={{ service: item.service }}
        >
          Enquire about this service <FiArrowUpRight />
        </Link>
      </div>
    </dialog>
  );
}

export default function Catalog({ preview = false }) {
  const { services, serviceError, loadingServices, retryServices } = useAuth();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);
  const types = [...new Set(services.map((s) => category(s.service)))];
  const displayed = preview
    ? services.slice(0, 3)
    : services.filter(
        (item) =>
          (filter === "All" || category(item.service) === filter) &&
          [item.service, item.description, item.provider]
            .join(" ")
            .toLowerCase()
            .includes(search.trim().toLowerCase()),
      );

  if (loadingServices)
    return (
      <div role="status" className="catalog pending">
        <div className="loading-card">
          <FiRefreshCw /> Loading services…
        </div>
        <div className="loading-card" aria-hidden="true" />
        <div className="loading-card" aria-hidden="true" />
      </div>
    );
  if (serviceError || services.length === 0)
    return (
      <div className="callout">
        <div>
          <h3>
            {serviceError
              ? "We couldn’t load the catalogue"
              : "Have a specific project in mind?"}
          </h3>
          <p>
            {serviceError ||
              "Share what your business needs and we’ll help define the scope."}
          </p>
        </div>
        <div className="actions">
          {serviceError && (
            <button className="btn outline" onClick={retryServices}>
              Try again
            </button>
          )}
          <Link to="/contact" className="btn">
            Contact us <FiArrowUpRight />
          </Link>
        </div>
      </div>
    );
  return (
    <>
      {!preview && (
        <div className="tools">
          <label className="search">
            <FiSearch />
            <input
              type="search"
              aria-label="Search services"
              placeholder="Search services"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          {types.length > 1 && (
            <div
              className="filters"
              role="group"
              aria-label="Service categories"
            >
              {["All", ...types].map((type) => (
                <button
                  key={type}
                  aria-pressed={filter === type}
                  onClick={() => setFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {displayed.length ? (
        <div className="catalog" key={filter}>
          {displayed.map((item, index) => {
            const type = category(item.service);
            return (
              <article
                className="service-card"
                style={{ "--delay": Math.min(index, 5) * 55 + "ms" }}
                key={item._id || index}
              >
                <ServiceArt type={type} />
                <h3>{item.service}</h3>
                <p>{item.description}</p>
                <div className="between">
                  <div>
                    <small>{item.price ? "Starting from" : "Pricing"}</small>
                    <strong>{item.price || "On request"}</strong>
                  </div>
                  <button
                    className="link"
                    onClick={() => setActive(item)}
                    aria-label={`View details for ${item.service}`}
                  >
                    Details <FiArrowUpRight />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="callout" role="status">
          No matching services.
          <button
            className="link"
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
          >
            Clear filters <FiArrowRight />
          </button>
        </div>
      )}
      {active && <ServiceInfo item={active} close={() => setActive(null)} />}
    </>
  );
}
