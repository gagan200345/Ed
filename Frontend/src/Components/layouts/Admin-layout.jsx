import EnquiryMix from "../EnquiryMix";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  FiGrid,
  FiMail,
  FiUsers,
  FiArrowRight,
  FiLayers,
  FiRefreshCw,
} from "react-icons/fi";
import { useAuth } from "../../store/auth";
import { friendlyError, readResponse } from "../../api";

async function loadList(response, field) {
  if (response.status === 404) {
    const data = await response.json().catch(() => ({}));
    if (data.message === `No ${field} found`) return [];
    throw new Error("List unavailable. Please retry.");
  }
  const data = await readResponse(response);
  if (!Array.isArray(data[field]))
    throw new Error("List unavailable. Please retry.");
  return data[field];
}

function Dashboard() {
  const {
    authorizationToken,
    services,
    loadingServices,
    serviceError,
    retryServices,
  } = useAuth();
  const route = useLocation().pathname;
  const index = route.replace(/\/$/, "") === "/admin";
  const [users, setUsers] = useState(null);
  const [contacts, setContacts] = useState(null);
  const [errors, setErrors] = useState({});
  const [reload, setReload] = useState(0);
  const [refreshing, setRefreshing] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    const options = {
      method: "GET",
      headers: { Authorization: authorizationToken },
      signal: controller.signal,
    };
    const getUsers = fetch(
      "https://ed-backend-r5j2.onrender.com/api/admin/users",
      options,
    );
    const getContacts = fetch(
      "https://ed-backend-r5j2.onrender.com/api/admin/contacts",
      options,
    );
    async function receive(promise, field, save) {
      try {
        const list = await loadList(await promise, field);
        if (!controller.signal.aborted) save(list);
      } catch (error) {
        if (!controller.signal.aborted)
          setErrors((old) => ({ ...old, [field]: friendlyError(error) }));
      }
    }
    Promise.all([
      receive(getUsers, "users", setUsers),
      receive(getContacts, "contacts", setContacts),
    ]).then(() => {
      if (!controller.signal.aborted) setRefreshing(false);
    });
    return () => controller.abort();
  }, [authorizationToken, reload]);
  function refresh() {
    retryServices();
    setErrors({});
    setUsers(null);
    setContacts(null);
    setRefreshing(true);
    setReload((v) => v + 1);
  }
  return (
    <main className="admin wash">
      <div className="wrap block">
        <div className="between">
          <div>
            <div className="eyebrow">
              <FiGrid /> Administration
            </div>
            <h1>Dashboard</h1>
          </div>
          <button
            className="btn outline"
            onClick={refresh}
            disabled={refreshing || loadingServices}
          >
            <FiRefreshCw className={refreshing ? "spin" : ""} /> Refresh
          </button>
        </div>
        <div className="stats">
          <Link to="/admin/users">
            <FiUsers />
            <span>Users</span>
            <strong>{errors.users ? "—" : (users?.length ?? "…")}</strong>
          </Link>
          <Link to="/admin/contacts">
            <FiMail />
            <span>Enquiries</span>
            <strong>{errors.contacts ? "—" : (contacts?.length ?? "…")}</strong>
          </Link>
          <Link to="/service">
            <FiLayers />
            <span>Services</span>
            <strong>
              {loadingServices ? "…" : serviceError ? "—" : services.length}
            </strong>
          </Link>
        </div>
        {route.endsWith("/contacts") && <EnquiryMix items={contacts} />}
        <nav className="admin-nav" aria-label="Dashboard">
          <NavLink
            className={({ isActive }) => (isActive || index ? "active" : "")}
            to="/admin/users"
          >
            Users
          </NavLink>
          <NavLink to="/admin/contacts">Enquiries</NavLink>
        </nav>
        <Outlet
          context={{
            users,
            setUsers,
            contacts,
            setContacts,
            errors,
            refreshing,
          }}
        />
      </div>
    </main>
  );
}

export default function AdminLayout() {
  const { user, token, loadingUser, profileError } = useAuth();
  if (loadingUser)
    return (
      <main className="wrap block" role="status">
        Loading account…
      </main>
    );
  if (!token || !user?.isAdmin)
    return (
      <main className="wrap block centered">
        <h1>Admin access required</h1>
        <p className="lead">
          {profileError || "This area is for studio administrators."}
        </p>
        <Link
          className="btn space"
          to={token && user ? "/" : "/login"}
          state={{ next: "/admin" }}
        >
          {token && user ? "Return home" : "Sign in"} <FiArrowRight />
        </Link>
      </main>
    );
  return <Dashboard key={token} />;
}
