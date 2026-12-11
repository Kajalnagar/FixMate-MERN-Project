import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, ClipboardList, Clock3, CheckCircle2, Activity } from "lucide-react";
import api from "../api";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";
const Stat = ({ icon: Icon, label, value }) => <div className="stat-card"><span className="stat-icon"><Icon size={20}/></span><div><p>{label}</p><strong>{value}</strong></div></div>;
export default function StudentDashboard() {
  const [items, setItems] = useState([]); const [error, setError] = useState("");
  useEffect(() => { api.get("/complaints/my").then(r => setItems(r.data.complaints)).catch(e => setError(e.response?.data?.message || "Could not load complaints")); }, []);
  const count = s => items.filter(x => x.status === s).length;
  return <><section className="welcome-row"><div><p className="eyebrow">STUDENT SPACE</p><h1>Your voice matters.</h1><p className="muted">Raise a concern and keep an eye on its progress.</p></div><Link className="btn primary" to="/new-complaint"><Plus size={18}/> Submit a complaint</Link></section>
    <div className="stats-grid"><Stat icon={ClipboardList} label="Total complaints" value={items.length}/><Stat icon={Clock3} label="Pending" value={count("Pending")}/><Stat icon={Activity} label="In progress" value={count("In Progress")}/><Stat icon={CheckCircle2} label="Resolved" value={count("Resolved")}/></div>
    <section className="panel"><div className="panel-heading"><div><h2>My complaints</h2><p className="muted">A quick view of the issues you have reported.</p></div><Link to="/new-complaint" className="text-link">+ Add new</Link></div>
    {error && <div className="alert">{error}</div>}{items.length === 0 ? <div className="empty"><div>✦</div><h3>No complaints yet</h3><p>When you report a campus issue, it will appear here.</p><Link className="btn primary" to="/new-complaint">Submit your first complaint</Link></div> :
      <div className="table-wrap"><table><thead><tr><th>Complaint</th><th>Category</th><th>Priority</th><th>Status</th><th>Submitted</th></tr></thead><tbody>{items.map(x => <tr key={x._id}><td><strong>{x.title}</strong><small className="table-sub">{x._id.slice(-7).toUpperCase()}</small></td><td>{x.category}</td><td><PriorityBadge value={x.priority}/></td><td><StatusBadge value={x.status}/></td><td>{new Date(x.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}
    </section></>;
}
