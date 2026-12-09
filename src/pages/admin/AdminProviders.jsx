import { useEffect, useState } from "react";
import api, { errorMessage } from "../../api/client.js";
import ServiceBadge from "../../components/ServiceBadge.jsx";
import Icon from "../../components/Icon.jsx";
import Skeleton from "../../components/Skeleton.jsx";
import { initials } from "../../utils/services.js";
import { btn, btnOutline, errorText } from "../../utils/ui.js";

const FILTERS = [
  { value: "pending", label: "Pending" },
  { value: "verified", label: "Verified" },
  { value: "rejected", label: "Rejected" },
  { value: "", label: "All" },
];

const STRIP = {
  pending: "from-gold to-amber-500",
  verified: "from-brand to-emerald-500",
  rejected: "from-red-500 to-rose-500",
};

export default function AdminProviders() {
  const [status, setStatus] = useState("pending");
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const params = status ? { status } : {};
      const { data } = await api.get("/admin/providers", { params });
      setItems(data);
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoaded(true);
    }
  };

  useEffect(() => { setLoaded(false); load(); }, [status]);

  const act = async (id, action) => {
    let reason;
    if (action === "reject") {
      reason = window.prompt("Reason for rejection?", "Documents not clear");
      if (reason === null) return;
    }
    try {
      await api.patch(`/admin/providers/${id}/verify`, { action, reason });
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">Providers</h1>
          <p className="mt-2 text-slate-600">Review documents, then verify or reject.</p>
        </div>
        <div className="flex flex-wrap gap-2 rounded-full bg-white/70 p-1 shadow-inner">
          {FILTERS.map((f) => (
            <button
              key={f.label}
              onClick={() => setStatus(f.value)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
                status === f.value
                  ? "bg-gradient-to-r from-brand to-brand-deep text-white shadow-glow"
                  : "text-slate-700 hover:bg-white hover:text-brand"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {error && <p className={errorText}>{error}</p>}

      {!loaded && (
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-52" />
          <Skeleton className="h-52" />
        </div>
      )}

      {loaded && items.length === 0 && (
        <div className="card animate-rise py-14 text-center">
          <p className="font-display text-xl font-bold">No providers here</p>
          <p className="mt-1 text-slate-600">Nobody matches this filter right now.</p>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {items.map((p, i) => (
          <article
            key={p._id}
            className="card card-lift animate-rise overflow-hidden p-0"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className={`h-1.5 w-full bg-gradient-to-r ${STRIP[p.verificationStatus] || "from-slate-300 to-slate-400"}`} />
            <div className="space-y-4 p-5">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand-soft to-emerald-200 text-sm font-bold text-brand-deep">
                  {initials(p.user?.name)}
                </span>
                <div className="flex-1">
                  <p className="font-display text-lg font-bold">{p.user?.name}</p>
                  <p className="text-sm text-slate-600">{p.user?.email}</p>
                </div>
                <span className="text-xs font-semibold capitalize text-slate-500">{p.verificationStatus}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm">
                <ServiceBadge category={p.category} size="h-8 w-8" />
                <span className="font-medium">{p.category}</span>
                <span className="flex items-center gap-1 text-slate-500">
                  <Icon name="pin" className="h-3.5 w-3.5" /> {p.areas.join(", ")}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {p.documents.map((d, idx) => (
                  <a
                    key={idx}
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-paper px-3 py-1.5 text-sm font-medium text-brand-deep ring-1 ring-brand/15 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-soft"
                  >
                    {d.docType} {idx + 1}
                  </a>
                ))}
                {p.documents.length === 0 && <span className="text-sm text-slate-500">No documents</span>}
              </div>

              {p.verificationStatus === "pending" && (
                <div className="flex gap-2 pt-1">
                  <button className={btn} onClick={() => act(p._id, "verify")}>Verify</button>
                  <button className={btnOutline} onClick={() => act(p._id, "reject")}>Reject</button>
                </div>
              )}
              {p.verificationStatus === "verified" && (
                <button className={btnOutline} onClick={() => act(p._id, "reject")}>Remove verification</button>
              )}
              {p.verificationStatus === "rejected" && (
                <button className={btn} onClick={() => act(p._id, "verify")}>Verify</button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
