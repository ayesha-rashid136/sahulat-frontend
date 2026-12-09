import Icon from "./Icon.jsx";
import { serviceFor } from "../utils/services.js";

// Illustrated header for service cards: gradient scene with floating shapes
export default function ServiceArt({ category }) {
  const s = serviceFor(category);
  return (
    <div className={`relative h-36 w-full overflow-hidden rounded-xl bg-gradient-to-br ${s.grad}`}>
      <span className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-white/20 blur-[2px] animate-drift" />
      <span className="absolute -bottom-10 right-4 h-36 w-36 rounded-full bg-white/15" />
      <span className="absolute right-10 top-5 h-9 w-9 rotate-12 rounded-xl bg-white/25" />
      <span className="absolute bottom-5 left-8 h-3 w-16 rounded-full bg-white/30" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="animate-float grid h-16 w-16 place-items-center rounded-2xl bg-white/25 text-white shadow-lg backdrop-blur">
          <Icon name={s.icon} className="h-8 w-8" />
        </span>
      </div>
    </div>
  );
}
