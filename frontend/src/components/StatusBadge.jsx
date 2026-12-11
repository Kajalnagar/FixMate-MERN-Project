export default function StatusBadge({ value }) { return <span className={`badge status-${value?.toLowerCase().replaceAll(" ", "-")}`}>{value}</span>; }
