import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage } from "../../api/client.js";
import Icon from "../../components/Icon.jsx";
import CountUp from "../../components/CountUp.jsx";
import Skeleton from "../../components/Skeleton.jsx";
import { card, btnOutline, errorText } from "../../utils/ui.js";

// Bars grow from 0 to their value after mount
function Bars({ title, rows, total, gradient }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={`${card} animate-rise`}>
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="mt-5 space-y-4">
        {rows.length === 0 && <p className="text-sm text-slate-500">No data yet.</p>}
        {rows.map((r) => {
          const pct = total ? Math.round((r.count / total) * 100) : 0;
          return (
            <div key={String(r._id)}>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="font-medium">{r._id || "Unknown"}</span>
                <span className="font-semibold text-slate-600">{r.count}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full bg-gradient-to-r transition-all duration-1000 ease-out ${gradient}`}
                  style={{ width: ready ? `${pct}%` : "0%" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/dashboard")
      .then((r) => setData(r.data))
      .catch((e) => setError(errorMessage(e)));
  }, []);

  if (error) return <p className={errorText}>{error}</p>;
  if (!data) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        <Skeleton className="h-36" />
        <Skeleton className="h-36" />
        <Skeleton className="h-36" />
      </div>
    );
  }

  const total = data.bookingsByStatus.reduce((sum, r) => sum + r.count, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">Overview</h1>
          <p className="mt-2 text-slate-600">The marketplace at a glance.</p>
        </div>
        <Link to="/admin/providers" className={btnOutline}>
          <Icon name="shield" className="h-4 w-4" /> Review providers
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <section className="animate-rise relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand via-emerald-600 to-brand-deep p-6 text-white shadow-glow">
          <span className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold/35 blur-xl" aria-hidden="true" />
          <p className="relative text-sm text-white/80">Revenue (simulated)</p>
          <p className="relative mt-2 font-display text-4xl font-extrabold">
            Rs <CountUp value={data.revenue.total} />
          </p>
          <p className="relative mt-2 text-sm text-white/80">{data.revenue.count} paid bookings</p>
        </section>
        <section className="card card-lift animate-rise" style={{ animationDelay: "80ms" }}>
          <p className="text-sm text-slate-500">Total bookings</p>
          <p className="mt-2 font-display text-4xl font-extrabold text-gradient">
            <CountUp value={total} />
          </p>
        </section>
        <section className="card card-lift animate-rise" style={{ animationDelay: "160ms" }}>
          <p className="text-sm text-slate-500">Active categories</p>
          <p className="mt-2 font-display text-4xl font-extrabold text-gradient">
            <CountUp value={data.bookingsByCategory.length} />
          </p>
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Bars title="By status" rows={data.bookingsByStatus} total={total} gradient="from-brand to-emerald-400" />
        <Bars title="By category" rows={data.bookingsByCategory} total={total} gradient="from-gold to-amber-400" />
        <Bars title="By area" rows={data.bookingsByArea} total={total} gradient="from-sky-400 to-blue-600" />
      </div>
    </div>
  );
}
