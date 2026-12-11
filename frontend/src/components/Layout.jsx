import { Link, NavLink, useNavigate } from "react-router-dom";
import { ClipboardList, LayoutDashboard, LogOut, PlusCircle, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Layout({ children }) {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const signOut = () => { logout(); navigate("/login"); };
  return <div className="app-shell">
    <header className="topbar"><Link className="brand" to={user?.role === "admin" ? "/admin" : "/"}><span className="brand-mark">F</span><span>FixMate<small>Campus care, made simple</small></span></Link>
      <nav>{user?.role === "admin" ? <><NavLink to="/admin"><LayoutDashboard size={17}/> Dashboard</NavLink><NavLink to="/admin/complaints"><ClipboardList size={17}/> All complaints</NavLink></> : <><NavLink to="/"><LayoutDashboard size={17}/> Dashboard</NavLink><NavLink to="/new-complaint"><PlusCircle size={17}/> New complaint</NavLink></>}
      <span className="user-chip">{user?.role === "admin" ? <ShieldCheck size={15}/> : null}{user?.name}</span><button className="icon-button" onClick={signOut} title="Log out"><LogOut size={18}/></button></nav>
    </header><main className="main-content">{children}</main><footer>FixMate · Making campus life better, one report at a time.</footer>
  </div>;
}
