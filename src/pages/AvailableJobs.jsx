import { useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage } from "../api/client.js";
import usePolling from "../hooks/usePolling.js";
import Icon from "../components/Icon.jsx";
import ServiceArt from "../components/ServiceArt.jsx";
import { serviceFor } from "../utils/services.js";
import { btn, btnOutline, errorText } from "../utils/ui.js";

export default function AvailableJobs() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const { data } = await api.get("/bookings/available");
      setJobs(data);
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  usePolling(load, 10000, []);

  const accept = async (id) => {
    setError("");
    try {
      await api.patch(`/bookings/${id}/status`, { status: "Accepted" });
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-extrabold">Open requests</h1>
        <p className="mt-2 text-slate-600">New requests in your service and area. Accept one to get started.</p>
      </div>

      {error && <p className={errorText}>{error}</p>}

      {jobs.length === 0 && (
        <div className="card animate-rise flex flex-col items-center bg-gradient-to-br from-white to-brand-soft/50 py-14 text-center">
          <span className="animate-float grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand to-emerald-500 text-white shadow-glow">
            <Icon name="pin" className="h-7 w-7" />
          </span>
          <p className="mt-5 font-display text-2xl font-bold">No open requests</p>
          <p className="mt-1 text-slate-600">New bookings will appear here automatically.</p>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {jobs.map((j, i) => (
          <article key={j._id} className="card card-lift animate-rise p-4" style={{ animationDelay: `${i * 70}ms` }}>
            <ServiceArt category={j.category} />
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-xl font-bold">{serviceFor(j.category).label}</p>
                <p className="mt-1 flex items-center gap-1 text-sm text-slate-600">
                  <Icon name="pin" className="h-3.5 w-3.5" /> {j.area}
                </p>
              </div>
              <p className="text-gradient font-display text-2xl font-extrabold">Rs {j.amount}</p>
            </div>
            <p className="mt-3 text-sm text-slate-500">{j.trackingNumber}</p>
            <div className="mt-5 flex gap-3">
              <button className={btn} onClick={() => accept(j._id)}>Accept job</button>
              <Link to={`/bookings/${j._id}`} className={btnOutline}>Details</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
