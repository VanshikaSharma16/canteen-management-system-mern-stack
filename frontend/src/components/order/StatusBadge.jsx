import { STATUS_LABEL, STATUS_STYLE } from "../../lib/orders";

const StatusBadge = ({ status }) => (
  <span
    className={`inline-block text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full border ${STATUS_STYLE[status]}`}
  >
    {STATUS_LABEL[status]}
  </span>
);

export default StatusBadge;
