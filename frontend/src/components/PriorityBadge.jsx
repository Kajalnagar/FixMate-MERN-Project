export default function PriorityBadge({ value }) { return <span className={`badge priority-${value?.toLowerCase()}`}>{value} priority</span>; }
