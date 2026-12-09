import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/client.js";
import usePolling from "../hooks/usePolling.js";
import Icon from "./Icon.jsx";
import { navFor } from "../utils/roles.js";
import { initials } from "../utils/services.js";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unread, setUnread] = useState(0);

  usePolling(async () => {
    try {
      const { data } = await api.get("/notifications/unread-count");
      setUnread(data.count);
    } catch {
      // handled by the API interceptor
    }
  }, 10000, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-white/70 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="group flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-emerald-500 font-display text-lg font-extrabold text-gold shadow-glow transition duration-300 group-hover:rotate-6">
              S
            </span>
            <span className="font-display text-xl font-extrabold text-brand-deep">Sahulat</span>
          </Link>

          <nav className="flex flex-wrap gap-1 rounded-full bg-white/60 p-1 shadow-inner">
            {navFor(user.role).map(([to, label, icon]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/bookings"}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-brand to-brand-deep text-white shadow-glow"
                      : "text-slate-600 hover:bg-white hover:text-ink"
                  }`
                }
              >
                <Icon name={icon} className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <NavLink
              to="/notifications"
              aria-label="Notifications"
              className={`relative grid h-10 w-10 place-items-center rounded-full bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-brand ${unread > 0 ? "animate-pulse-ring" : ""}`}
            >
              <Icon name="bell" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gradient-to-br from-gold to-amber-400 px-1 text-xs font-bold text-ink shadow">
                  {unread}
                </span>
              )}
            </NavLink>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-soft to-emerald-200 text-sm font-bold text-brand-deep">
                {initials(user.name)}
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs capitalize text-slate-500">{user.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              aria-label="Log out"
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:text-red-600"
            >
              <Icon name="logout" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div key={location.pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
