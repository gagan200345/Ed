import { useState, useEffect } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useOutletContext,
} from "react-router-dom";
import { FiArrowLeft, FiTrash2 } from "react-icons/fi";
import { useAuth } from "../store/auth";
import { friendlyError, readResponse } from "../api";

function UserEditor({ id }) {
  const { authorizationToken } = useAuth();
  const { setUsers, refreshing } = useOutletContext();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    async function load() {
      try {
        const res = await fetch(
          `https://ed-backend-r5j2.onrender.com/api/admin/users/${id}`,
          {
            method: "GET",
            headers: { Authorization: authorizationToken },
            signal: ctrl.signal,
          },
        );
        const { user } = await readResponse(res);
        if (!user) throw new Error("User not found.");
        if (!ctrl.signal.aborted)
          setUser({
            username: user.username,
            phone: String(user.phone ?? ""),
            email: user.email,
          });
      } catch (err) {
        if (!ctrl.signal.aborted) setError(friendlyError(err));
      }
    }
    load();
    return () => ctrl.abort();
  }, [id, authorizationToken]);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      const response = await fetch(
        `https://ed-backend-r5j2.onrender.com/api/admin/users/${id}`,
        {
          method: "PATCH",
          headers: {
            Authorization: authorizationToken,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(user),
        },
      );
      await readResponse(response);
      setUsers(
        (rows) =>
          rows?.map((row) => (row._id === id ? { ...row, ...user } : row)) ??
          null,
      );
      setSaved(true);
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (
      !window.confirm(
        `Permanently delete the account for ${user.email}? This cannot be undone.`,
      )
    )
      return;
    setBusy(true);
    setSaved(false);
    setError("");
    try {
      const response = await fetch(
        `https://ed-backend-r5j2.onrender.com/api/admin/users/delete/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: authorizationToken },
        },
      );
      await readResponse(response);
      setUsers((rows) => rows?.filter((row) => row._id !== id) ?? null);
      navigate("/admin/users", { replace: true });
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel editor">
      <Link className="link" to="/admin/users">
        <FiArrowLeft /> All users
      </Link>
      <h2>Edit user</h2>
      {error && (
        <p className="failure" role="alert">
          {error}
        </p>
      )}
      {saved && (
        <p className="success" role="status">
          User updated.
        </p>
      )}
      {!user && !error && <p role="status">Loading user…</p>}
      {user && (
        <form className="form" onSubmit={submit}>
          {[
            ["username", "Name", "text"],
            ["email", "Email", "email"],
            ["phone", "Phone", "tel"],
          ].map(([name, label, type]) => (
            <label key={name}>
              {label}
              <input
                name={name}
                value={user[name]}
                type={type}
                disabled={busy}
                onChange={(e) => {
                  setSaved(false);
                  setUser({ ...user, [name]: e.target.value });
                }}
                required
              />
            </label>
          ))}
          <div className="actions">
            <button className="btn" disabled={busy || refreshing}>
              Save changes
            </button>
            <button
              type="button"
              className="btn outline danger"
              disabled={busy || refreshing}
              onClick={remove}
            >
              <FiTrash2 />
              Delete user
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
export default function AdminUserEdit() {
  const { id } = useParams();
  return <UserEditor id={id} key={id} />;
}
