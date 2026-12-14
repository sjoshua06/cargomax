import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navLinkClass = ({ isActive }) =>
  `portal-nav__link${isActive ? " is-active" : ""}`;

function PortalLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate("/login", { replace: true });
  }

  return (
    <>
      <header className="portal-header">
        <div className="container portal-header__inner">
          {/* Top-left corner: Sign Out button + CargoMax logo */}
          <div className="portal-header__left">
            <button
              type="button"
              className="signout-btn"
              onClick={handleSignOut}
              aria-label="Sign out"
            >
              <LogOut size={15} strokeWidth={2} aria-hidden="true" />
              <span>Sign Out</span>
            </button>

            <Link
              to="/locations"
              className="portal-logo"
              aria-label="CargoMax Operations Portal"
            >
              <img
                src="/logo/logo-png.png"
                alt="CargoMax — We Serve With Passion"
                width="156"
                height="52"
              />
            </Link>
          </div>

          {/* Right side: navigation + employee badge */}
          <div className="portal-header__right">
            <nav className="portal-nav" aria-label="Portal navigation">
              <NavLink to="/locations" className={navLinkClass}>
                Locations
              </NavLink>
              {user?.role === "ADMIN" ? (
                <NavLink to="/admin/users" className={navLinkClass}>
                  Employees
                </NavLink>
              ) : null}
            </nav>

            {user ? (
              <div className="portal-user">
                <span className="portal-user__name">{user.name}</span>
                <span
                  className={`role-pill${
                    user.role === "ADMIN" ? " role-pill--admin" : ""
                  }`}
                >
                  {user.role}
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <main className="portal-main">
        <Outlet />
      </main>
    </>
  );
}

export default PortalLayout;
