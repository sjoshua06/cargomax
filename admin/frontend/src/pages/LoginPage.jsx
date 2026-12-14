import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { AlertCircle, Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const { user, loading, authError, signIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return <div className="portal-loading">Verifying session…</div>;
  }

  if (user) {
    return <Navigate to="/locations" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    setSubmitting(true);
    try {
      await signIn(email, password);
      navigate("/locations", { replace: true });
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  }

  const displayError = error || authError;

  return (
    <div className="login-page">
      {/* Left Brand Panel */}
      <aside className="login-brand">
        <div className="login-brand__logo">
          <img
            src="/logo/logo-png.png"
            alt="CargoMax — We Serve With Passion"
            width="162"
            height="54"
          />
        </div>

        <div className="login-brand__copy">
          <span className="login-brand__tag">Internal Operations Portal</span>
          <h1 className="login-brand__heading">
            Export Shipment Management &amp; Live Tracking Desk.
          </h1>
          <p className="login-brand__text">
            Sign in with your authorized CargoMax employee or administrator
            credentials to upload FCL and LCL manifests for Chennai, Mumbai, and
            Tuticorin.
          </p>
        </div>

        <div className="login-brand__footer">
          CargoMax Logistics · Authorized Personnel Only
        </div>
      </aside>

      {/* Right Sign-In Form */}
      <main className="login-form-side">
        <div className="login-card">
          <h2 className="login-card__title">Sign in to Portal</h2>
          <p className="login-card__sub">
            Use your assigned CargoMax email and password.
          </p>

          <form className="portal-form" onSubmit={handleSubmit} noValidate>
            {displayError ? (
              <div className="alert alert--error" role="alert">
                <AlertCircle size={18} aria-hidden="true" />
                <span>{displayError}</span>
              </div>
            ) : null}

            <div className="field">
              <label htmlFor="login-email" className="field__label">
                Work Email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="employee@cargomax.co.in"
                className="field__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="login-password" className="field__label">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                className="field__input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={submitting}
            >
              <Lock size={15} aria-hidden="true" />
              <span>{submitting ? "Signing in…" : "Sign In"}</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;
