import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import api, { errorMessage } from "../api/client.js";
import Icon from "../components/Icon.jsx";
import ServiceBadge from "../components/ServiceBadge.jsx";
import { SERVICES, AREAS } from "../utils/services.js";
import { OPTIONS } from "../utils/catalog.js";
import { btn, errorText, input, label } from "../utils/ui.js";

export default function CreateBooking() {
  const navigate = useNavigate();
  const pre = useLocation().state || {};
  const { register, handleSubmit, setValue, watch, formState: { isSubmitting } } = useForm({
    defaultValues: { category: pre.category || "Home Services", area: AREAS.includes(pre.area) ? pre.area : "DHA", payNow: true },
  });
  const category = watch("category");
  const [option, setOption] = useState(null);
  const [slot, setSlot] = useState(pre.slot || "");
  const [error, setError] = useState("");

  // Coming from the Doctors page: preselect the doctor and fill the fee
  useEffect(() => {
    if (!pre.optionName) return;
    const o = (OPTIONS[pre.category] || []).find((x) => x.name === pre.optionName);
    if (o) { setOption(o); setValue("amount", o.price); }
  }, []);

  const pickCategory = (key) => { setOption(null); setSlot(""); setValue("amount", ""); };
  const pickOption = (o) => { setOption(o); setSlot(o.slots ? o.slots[0] : ""); if (o.price) setValue("amount", o.price); };

  const onSubmit = async (v) => {
    setError("");
    const detail = option ? `${option.name}${slot ? ` at ${slot}` : ""}` : v.category;
    try {
      const { data } = await api.post("/bookings", {
        category: v.category,
        area: v.area,
        address: [detail, v.address].filter(Boolean).join(" · "),
        scheduledAt: v.scheduledAt ? new Date(v.scheduledAt).toISOString() : undefined,
        amount: Number(v.amount),
      });
      if (v.payNow) {
        try {
          // one key per booking, so a retry can never charge twice
          await api.post(`/wallet/pay/${data._id}`, {}, { headers: { "Idempotency-Key": crypto.randomUUID() } });
        } catch { /* not enough balance: the booking page has a Pay button after a top-up */ }
      }
      navigate(`/bookings/${data._id}`);
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-4xl font-extrabold">Book a service</h1>
        <p className="mt-2 text-slate-600">Choose a service, pick exactly what you need, then add the details.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <section className="card">
          <p className={label}>1. Service</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <label key={s.key} className={`group card-lift flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 transition duration-300 ${category === s.key ? "border-brand bg-gradient-to-br from-brand-soft to-white shadow-glow" : "border-slate-200 bg-white hover:border-slate-300"}`}>
                <input type="radio" value={s.key} className="sr-only" {...register("category", { required: true, onChange: () => pickCategory(s.key) })} />
                <ServiceBadge category={s.key} />
                <span className="font-semibold">{s.label}</span>
                {category === s.key && <Icon name="check" className="ml-auto h-5 w-5 text-brand animate-rise" />}
              </label>
            ))}
          </div>
        </section>

        <section className="card animate-rise" key={category}>
          <p className={label}>2. {category === "Health" ? "Doctor or health service" : category === "Bills" ? "Which bill?" : "What do you need?"}</p>
          <div className="mt-3 grid gap-3">
            {(OPTIONS[category] || []).map((o) => (
              <div key={o.name} className={`rounded-2xl border-2 p-4 transition duration-300 ${option?.name === o.name ? "border-brand bg-brand-soft/60" : "border-slate-200 bg-white hover:border-brand/50"}`}>
                <button type="button" className="flex w-full items-center justify-between gap-3 text-left" onClick={() => pickOption(o)}>
                  <span><span className="block font-semibold">{o.name}</span><span className="text-sm text-slate-600">{o.note}</span></span>
                  <span className="shrink-0 font-display font-bold text-brand">{o.price ? `Rs ${o.price}` : "Your amount"}</span>
                </button>
                {option?.name === o.name && o.slots && (
                  <div className="mt-3 flex flex-wrap gap-2 animate-rise">
                    {o.slots.map((s) => (
                      <button type="button" key={s} onClick={() => setSlot(s)} className={`chip ${slot === s ? "!border-brand !bg-brand !text-white" : ""}`}>{s}</button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="card grid gap-4 sm:grid-cols-2">
          {error && <p className={`${errorText} sm:col-span-2`}>{error}</p>}
          <div>
            <label className={label}>Area</label>
            <select className={input} {...register("area", { required: true })}>{AREAS.map((a) => <option key={a} value={a}>{a}</option>)}</select>
          </div>
          <div>
            <label className={label}>Date and time</label>
            <input className={input} type="datetime-local" {...register("scheduledAt")} />
          </div>
          <div className="sm:col-span-2">
            <label className={label}>Address{category === "Bills" ? " / consumer number" : ""}</label>
            <input className={input} placeholder={category === "Bills" ? "Consumer number, address" : "House, street, block"} {...register("address")} />
          </div>
          <div className="sm:col-span-2">
            <label className={label}>Amount (Rs)</label>
            <input className={input} type="number" min="0" placeholder="e.g. 1500" {...register("amount", { required: true, min: 0 })} />
          </div>
          <label className="sm:col-span-2 flex cursor-pointer items-center gap-3 rounded-xl bg-brand-soft/60 p-3 text-sm font-medium">
            <input type="checkbox" className="h-4 w-4 accent-[#6B4226]" {...register("payNow")} />
            Pay now from my Sahulat Wallet (if the balance is low, I can top up and pay on the next page)
          </label>
        </section>

        <button className={`${btn} w-full py-3.5 text-base`} disabled={isSubmitting}>
          {isSubmitting ? "Booking..." : "Confirm booking"}
        </button>
      </form>
    </div>
  );
}
