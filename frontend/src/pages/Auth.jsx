import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Auth({ mode }) {
  const isRegister = mode === "register"; const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const { login, register } = useAuth(); const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setError(""); setBusy(true); try {
    const user = isRegister ? await register(form) : await login(form.email, form.password);
    navigate(user.role === "admin" ? "/admin" : "/");
  } catch (err) { setError(err.response?.data?.message || "Something went wrong. Check the server connection."); } finally { setBusy(false); } };
  return <div className="auth-wrap"><div className="auth-art"><div className="art-orb">♡</div><p className="eyebrow">YOUR CAMPUS. YOUR VOICE.</p><h1>A better campus<br/>starts with you.</h1><p>Report an issue, follow its progress, and help make your college a better place for everyone.</p><div className="art-note">✦ Every concern deserves attention.</div></div>
    <form className="auth-card" onSubmit={submit}><span className="eyebrow">{isRegister ? "JOIN THE COMMUNITY" : "WELCOME BACK"}</span><h2>{isRegister ? "Create your account" : "Sign in to FixMate"}</h2><p className="muted">{isRegister ? "Start making a difference on campus." : "Your campus updates are waiting for you."}</p>
      {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Enter your name" required/></label>}
      <label>Email address<input name="email" type="email" value={form.email} onChange={change} placeholder="you@college.edu" required/></label>
      <label>Password<input name="password" type="password" minLength="8" value={form.password} onChange={change} placeholder="At least 8 characters" required/></label>
      {error && <div className="alert">{error}</div>}<button className="btn primary full" disabled={busy}>{busy ? "Please wait..." : isRegister ? "Create account" : "Sign in"}</button>
      <p className="auth-switch">{isRegister ? "Already have an account?" : "New to FixMate?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
    </form></div>;
}
