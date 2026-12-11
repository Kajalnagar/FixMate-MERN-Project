import { useEffect, useState } from "react";
import { ClipboardList, Clock3, Activity, CheckCircle2, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";
const Stat = ({icon:Icon,label,value}) => <div className="stat-card"><span className="stat-icon"><Icon size={20}/></span><div><p>{label}</p><strong>{value ?? "—"}</strong></div></div>;
export default function AdminDashboard() {
 const [stats,setStats]=useState({}); const [items,setItems]=useState([]); const [error,setError]=useState("");
 useEffect(()=>{Promise.all([api.get("/admin/stats"),api.get("/admin/complaints")]).then(([a,b])=>{setStats(a.data);setItems(b.data.complaints.slice(0,6));}).catch(e=>setError(e.response?.data?.message||"Could not load admin data"));},[]);
 return <><section className="welcome-row"><div><p className="eyebrow">ADMINISTRATION</p><h1>Campus overview</h1><p className="muted">Review reports and keep campus issues moving forward.</p></div><Link className="btn primary" to="/admin/complaints"><ClipboardList size={18}/> Manage complaints</Link></section>
 {error&&<div className="alert">{error}</div>}<div className="stats-grid"><Stat icon={ClipboardList} label="All complaints" value={stats.total}/><Stat icon={Clock3} label="Pending" value={stats.pending}/><Stat icon={Activity} label="In progress" value={stats.inProgress}/><Stat icon={CheckCircle2} label="Resolved" value={stats.resolved}/><Stat icon={AlertTriangle} label="High priority" value={stats.highPriority}/></div>
 <section className="panel"><div className="panel-heading"><div><h2>Recently submitted</h2><p className="muted">The latest campus concerns.</p></div><Link className="text-link" to="/admin/complaints">View all →</Link></div>
 {items.length===0?<div className="empty"><h3>No complaints received</h3><p>New student reports will show up here.</p></div>:<div className="table-wrap"><table><thead><tr><th>Complaint</th><th>Student</th><th>Category</th><th>Priority</th><th>Status</th></tr></thead><tbody>{items.map(x=><tr key={x._id}><td><strong>{x.title}</strong><small className="table-sub">{new Date(x.createdAt).toLocaleString()}</small></td><td>{x.studentName}</td><td>{x.category}</td><td><PriorityBadge value={x.priority}/></td><td><StatusBadge value={x.status}/></td></tr>)}</tbody></table></div>}</section></>;
}
