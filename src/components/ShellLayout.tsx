import { Link, NavLink, Outlet } from "react-router-dom";

const routes = [
  { label: "Home", to: "/" },
  { label: "Jobs", to: "/jobs" },
  { label: "Analyze", to: "/analyze" },
  { label: "Resume", to: "/resume" },
  { label: "Applications", to: "/applications" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Settings", to: "/settings" },
  { label: "Proof", to: "/proof" },
];

export function ShellLayout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          Placement Suite
        </Link>
        <div className="external-links">
          <a href="https://daily-job-feed.vercel.app/" target="_blank" rel="noreferrer">
            Job Feed
          </a>
          <a href="https://kodnest-design-studi01.vercel.app/" target="_blank" rel="noreferrer">
            Design Studio
          </a>
          <a href="https://resume-rud8.vercel.app/" target="_blank" rel="noreferrer">
            Resume App
          </a>
        </div>
      </header>
      <div className="content-grid">
        <nav className="side-nav">
          {routes.map((route) => (
            <NavLink
              className={({ isActive }) => `side-link ${isActive ? "active" : ""}`}
              key={route.to}
              to={route.to}
              end={route.to === "/"}
            >
              {route.label}
            </NavLink>
          ))}
        </nav>
        <main className="page-panel">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
