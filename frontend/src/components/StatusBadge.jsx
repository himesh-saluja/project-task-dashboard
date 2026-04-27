import { prettyLabel } from "../utils/constants";

function StatusBadge({ status }) {
  return <span className={`badge ${status}`}>{prettyLabel(status)}</span>;
}

export default StatusBadge;
