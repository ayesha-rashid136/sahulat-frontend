import Icon from "./Icon.jsx";
import { serviceFor } from "../utils/services.js";

export default function ServiceBadge({ category, size = "h-11 w-11" }) {
  const s = serviceFor(category);
  return (
    <span className={`grid shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md transition duration-300 group-hover:scale-105 ${s.grad} ${size}`}>
      <Icon name={s.icon} className="h-5 w-5" />
    </span>
  );
}
