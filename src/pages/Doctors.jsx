import { useNavigate } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import Reveal from "../components/Reveal.jsx";
import { DOCTORS } from "../utils/catalog.js";

export default function Doctors() {
  const navigate = useNavigate();
  const book = (d, slot) => navigate("/bookings/new", { state: { category: "Health", optionName: d.name, slot, area: d.area } });
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-extrabold">Doctors</h1>
        <p className="mt-2 text-slate-600">Pick a doctor and a time slot. You can pay from your wallet right when you book.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {DOCTORS.map((d, i) => (
          <Reveal key={d.name} delay={i * 90} className="h-full">
            <div className="card card-lift flex h-full flex-col gap-3">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-deep font-display text-xl font-bold text-white">
                  {d.name.split(" ")[1][0]}
                </span>
                <div>
                  <p className="font-display text-xl font-bold">{d.name}</p>
                  <p className="text-sm text-slate-600">{d.spec} · {d.area}</p>
                </div>
              </div>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                <Icon name="shieldCheck" className="h-4 w-4" /> Verified · Fee Rs {d.fee}
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {d.slots.map((s) => <button key={s} className="chip" onClick={() => book(d, s)}>{s}</button>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
