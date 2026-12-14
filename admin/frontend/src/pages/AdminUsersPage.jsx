import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { AlertCircle, CheckCircle2, UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

const INITIAL_FORM = {
  name: "",
  username: "",
  email: "",
  password: "",
  role: "EXPORT",
};

function AdminUsersPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetch("/api/admin/users");
      setUsers(data.users || []);
    } catch (err) {
      setFeedback({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === "ADMIN") {
      loadUsers();
    }
  }, [user, loadUsers]);

  if (user?.role !== "ADMIN") {
    return <Navigate to="/locations" replace />;
  }

  async function handleCreateUser(e) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      const { user: created } = await apiFetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setForm(INITIAL_FORM);
      setFeedback({
        type: "success",
        message: `Created ${created.role} account for ${created.name} (${created.username}).`,
      });
      await loadUsers();
    } catch (err) {
      setFeedback({ type: "error", message: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleActive(target) {
    try {
      await apiFetch(`/api/admin/users/${target.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: !target.is_active }),
      });
      await loadUsers();
    } catch (err) {
      setFeedback({ type: "error", message: err.message });
    }
  }

  return (
    <div className="container">
      <div className="portal-eyebrow">
        <span className="portal-eyebrow__rule" aria-hidden="true" />
        <span>Administrator Controls</span>
      </div>
      <h1 className="portal-title">Employee Access Management</h1>
      <p className="portal-subtitle">
        Create export employee or admin accounts and manage active portal access.
      </p>

      <div className="admin-grid">
        {/* Create employee form */}
        <section className="panel-card" aria-labelledby="create-emp-title">
          <h2 id="create-emp-title" className="panel-card__title">
            Add Employee
          </h2>

          <form className="portal-form" onSubmit={handleCreateUser}>
            {feedback.message ? (
              <div
                className={`alert alert--${
                  feedback.type === "error" ? "error" : "success"
                }`}
                role="alert"
              >
                {feedback.type === "error" ? (
                  <AlertCircle size={18} aria-hidden="true" />
                ) : (
                  <CheckCircle2 size={18} aria-hidden="true" />
                )}
                <span>{feedback.message}</span>
              </div>
            ) : null}

            <div className="field">
              <label htmlFor="emp-name" className="field__label">
                Full Name
              </label>
              <input
                id="emp-name"
                type="text"
                className="field__input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="emp-username" className="field__label">
                Username
              </label>
              <input
                id="emp-username"
                type="text"
                className="field__input"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="emp-email" className="field__label">
                Work Email
              </label>
              <input
                id="emp-email"
                type="email"
                className="field__input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="emp-password" className="field__label">
                Temporary Password (min 8 chars)
              </label>
              <input
                id="emp-password"
                type="password"
                minLength={8}
                className="field__input"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="emp-role" className="field__label">
                Role
              </label>
              <select
                id="emp-role"
                className="field__input"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="EXPORT">EXPORT</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={submitting}
            >
              <UserPlus size={15} aria-hidden="true" />
              <span>{submitting ? "Creating…" : "Create Employee"}</span>
            </button>
          </form>
        </section>

        {/* Employee directory */}
        <section className="panel-card" aria-labelledby="emp-dir-title">
          <div className="panel-card__head">
            <h2 id="emp-dir-title" className="panel-card__title">
              Registered Accounts ({users.length})
            </h2>
          </div>

          {loading ? (
            <p className="empty-state">Loading employees…</p>
          ) : users.length === 0 ? (
            <p className="empty-state">No employee accounts found.</p>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((emp) => (
                    <tr key={emp.id}>
                      <td>
                        <strong>{emp.name}</strong>
                      </td>
                      <td>{emp.username}</td>
                      <td>
                        <span
                          className={`role-pill${
                            emp.role === "ADMIN" ? " role-pill--admin" : ""
                          }`}
                        >
                          {emp.role}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`badge${
                            emp.is_active ? " badge--success" : " badge--error"
                          }`}
                        >
                          {emp.is_active ? "Active" : "Deactivated"}
                        </span>
                      </td>
                      <td>
                        {emp.id === user.id ? (
                          <span style={{ color: "var(--color-muted)", fontSize: 12 }}>
                            Current
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="tab-btn"
                            style={{ padding: "4px 8px" }}
                            onClick={() => handleToggleActive(emp)}
                          >
                            {emp.is_active ? "Deactivate" : "Reactivate"}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default AdminUsersPage;
