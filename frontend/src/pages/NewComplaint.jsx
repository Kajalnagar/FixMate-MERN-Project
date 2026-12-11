import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
const categories = ["Network / Wi-Fi","Cleanliness","Classroom","Washroom","Electricity","Water Supply","Library","Canteen","Security","Transport","Other"];
export default function NewComplaint() {
  const [form,setForm] = useState({title:"",category:"Network / Wi-Fi",priority:"Medium",description:""});
  const [error,setError] = useState(""); const [busy,setBusy] = useState(false); const navigate = useNavigate();
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = async e => { e.preventDefault(); setError(""); setBusy(true); try { await api.post("/complaints",form); navigate("/"); } catch(err) { setError(err.response?.data?.message || "Could not submit complaint"); } finally { setBusy(false); } };
  return <div className="form-page"><div className="page-heading"><p className="eyebrow">MAKE YOURSELF HEARD</p><h1>Submit a complaint</h1><p className="muted">Share the details so the college team can look into it.</p></div>
    <form className="panel complaint-form" onSubmit={submit}><label>Complaint title<input name="title" maxLength="100" value={form.title} onChange={change} placeholder="e.g. Wi-Fi not working in Block B" required/></label>
      <div className="form-grid"><label>Issue category<select name="category" value={form.category} onChange={change}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Priority<select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select></label></div>
      <label>Describe the issue<textarea name="description" rows="6" maxLength="2000" value={form.description} onChange={change} placeholder="Where is the issue? When did you notice it? Add any helpful details..." required/></label>
      <div className="priority-help">Choose a priority based on how urgently the issue needs attention. High priority should be used for urgent campus problems.</div>
      {error && <div className="alert">{error}</div>}<div className="form-actions"><button type="button" className="btn secondary" onClick={()=>navigate("/")}>Cancel</button><button className="btn primary" disabled={busy}>{busy ? "Submitting..." : "Submit complaint"}</button></div>
    </form></div>;
}
