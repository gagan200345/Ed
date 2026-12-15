import { useState } from "react";
import { Link } from "react-router-dom";
import { FiEdit2, FiSearch, FiTrash2 } from "react-icons/fi";
import { friendlyError, readResponse } from "../api";

export default function AdminList({
  inbox = false,
  items,
  error,
  remove,
  update,
}) {
  const [query, setQuery] = useState("");
  const [deleting, setDeleting] = useState(null);
  const [notice, setNotice] = useState("");
  const [failure, setFailure] = useState("");
  const title = inbox ? "Enquiries" : "Users";

  async function deleteItem(item) {
    const label = inbox ? "this enquiry" : "this account";
    if (
      !window.confirm(
        `Permanently delete ${label} for ${item.email}? This cannot be undone.`,
      )
    )
      return;
    setDeleting(item._id);
    setFailure("");
    setNotice("");
    try {
      await readResponse(await remove(item._id));
      update(
        (previous) => previous?.filter((row) => row._id !== item._id) ?? null,
      );
      setNotice(inbox ? "Enquiry deleted." : "User deleted.");
    } catch (err) {
      setFailure(friendlyError(err));
    } finally {
      setDeleting(null);
    }
  }

  if (error)
    return (
      <p role="alert" className="failure">
        {error}
      </p>
    );
  if (!items) return <p role="status">Loading {title.toLowerCase()}…</p>;
  const visible = items.filter((person) =>
    [person.username, person.email, inbox ? person.message : person.phone]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <section className="panel admin-list">
      <div className="between">
        <h2>
          {title} <span>({visible.length})</span>
        </h2>
        <label className="search">
          <FiSearch />
          <input
            type="search"
            aria-label={`Search ${title}`}
            value={query}
            placeholder={`Search ${title.toLowerCase()}`}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      {notice && (
        <p role="status" className="success">
          {notice}
        </p>
      )}
      {failure && (
        <p role="alert" className="failure">
          {failure}
        </p>
      )}
      {visible.length === 0 ? (
        <p className="empty">
          {query ? "No matches found." : `No ${title.toLowerCase()} yet.`}
        </p>
      ) : (
        <table aria-label={title}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>{inbox ? "Message" : "Phone"}</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item._id}>
                <td data-label="Name">
                  <strong className="person">
                    <i aria-hidden="true">
                      {item.username?.trim()?.[0]?.toUpperCase() || "?"}
                    </i>
                    {item.username}
                  </strong>
                  {!inbox && item.isAdmin && <small>Administrator</small>}
                </td>
                <td data-label="Email">
                  <a
                    href={`mailto:${encodeURIComponent(item.email).replace("%40", "@")}`}
                  >
                    {item.email}
                  </a>
                </td>
                <td
                  data-label={inbox ? "Message" : "Phone"}
                  className="message"
                >
                  {inbox ? item.message : item.phone}
                </td>
                <td data-label="Actions">
                  <div className="actions">
                    {!inbox && (
                      <Link
                        aria-label={`Edit ${item.username}`}
                        className="icon-btn"
                        to={`/admin/users/${item._id}/edit`}
                      >
                        <FiEdit2 />
                      </Link>
                    )}
                    <button
                      aria-label={`Delete ${inbox ? "enquiry" : "account"} for ${item.username}`}
                      className="icon-btn danger"
                      disabled={!!deleting}
                      onClick={() => deleteItem(item)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
