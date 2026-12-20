import { FiCheck } from "react-icons/fi";
import { STATUS_LABEL, STEPS, formatTime } from "../../lib/orders";

// Placed → Preparing → Ready → Collected, with the time each step happened.
const StatusTimeline = ({ order }) => {
  const reachedAt = Object.fromEntries(order.history.map((h) => [h.status, h.at]));
  const current = STEPS.indexOf(order.status);
  return (
    <ol className="grid grid-cols-4 gap-2">
      {STEPS.map((step, i) => {
        const done = i <= current;
        return (
          <li key={step} className="flex flex-col items-center text-center gap-2">
            <div className="flex items-center w-full">
              <div className={`h-0.5 flex-1 ${i === 0 ? "invisible" : done ? "bg-primary" : "bg-white/10"}`} />
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center border-2 shrink-0 ${
                  done ? "bg-primary border-primary text-black" : "border-white/15 text-white/40"
                } ${i === current && order.status !== "collected" ? "animate-pulse" : ""}`}
              >
                {done ? <FiCheck /> : i + 1}
              </span>
              <div
                className={`h-0.5 flex-1 ${i === STEPS.length - 1 ? "invisible" : i < current ? "bg-primary" : "bg-white/10"}`}
              />
            </div>
            <span className={`text-xs sm:text-sm font-semibold ${done ? "text-white" : "text-white/40"}`}>
              {STATUS_LABEL[step]}
            </span>
            <span className="text-[11px] text-white/40 h-4">{reachedAt[step] ? formatTime(reachedAt[step]) : ""}</span>
          </li>
        );
      })}
    </ol>
  );
};

export default StatusTimeline;
