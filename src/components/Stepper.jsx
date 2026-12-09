import { STATUS_ORDER } from "../utils/services.js";

export default function Stepper({ status }) {
  if (status === "Cancelled") {
    return (
      <p className="animate-rise rounded-xl bg-gradient-to-r from-red-50 to-rose-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200">
        This booking was cancelled.
      </p>
    );
  }

  const current = STATUS_ORDER.indexOf(status);

  return (
    <ol className="flex w-full items-start" aria-label="Booking progress">
      {STATUS_ORDER.map((step, i) => {
        const done = i <= current;
        const isCurrent = i === current;
        return (
          <li key={step} className="relative flex flex-1 flex-col items-center">
            {i > 0 && (
              <span className="absolute left-[-50%] top-4 h-1 w-full overflow-hidden rounded-full bg-slate-200">
                <span
                  className={`block h-full rounded-full bg-gradient-to-r from-brand to-emerald-400 transition-all duration-700 ${
                    i <= current ? "w-full" : "w-0"
                  }`}
                />
              </span>
            )}
            <span
              className={`relative z-10 grid h-9 w-9 place-items-center rounded-full text-xs font-bold transition-all duration-500 ${
                done
                  ? "bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow"
                  : "border-2 border-slate-300 bg-white text-slate-400"
              } ${isCurrent ? "animate-pulse-ring" : ""}`}
              style={{ transform: isCurrent ? "scale(1.08)" : "scale(1)" }}
            >
              {done && i < current ? "✓" : i + 1}
            </span>
            <span className={`mt-2 px-1 text-center text-xs leading-tight transition-colors duration-500 ${done ? "font-semibold text-ink" : "text-slate-500"}`}>
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
