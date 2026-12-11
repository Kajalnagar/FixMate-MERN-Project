import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Auth from "./pages/Auth";
import StudentDashboard from "./pages/StudentDashboard";
import NewComplaint from "./pages/NewComplaint";
import AdminDashboard from "./pages/AdminDashboard";
import AdminComplaints from "./pages/AdminComplaints";

function Guard({ children, admin=false }) {
 const { user, loading } = useAuth();
 if (loading) return <div className="loading">Loading FixMate...</div>;
 if (!user) return <Navigate to="/login" replace/>;
 if (admin && user.role !== "admin") return <Navigate to="/" replace/>;
 if (!admin && user.role === "admin") return <Navigate to="/admin" replace/>;
 return <Layout>{children}</Layout>;
}
export default function App() {
 const { user, loading } = useAuth();
 if (loading) return <div className="loading">Loading FixMate...</div>;
 return <Routes>
  <Route path="/login" element={user?<Navigate to={user.role==="admin"?"/admin":"/"}/>:<Auth mode="login"/>}/>
  <Route path="/register" element={user?<Navigate to="/"/>:<Auth mode="register"/>}/>
  <Route path="/" element={<Guard><StudentDashboard/></Guard>}/>
  <Route path="/new-complaint" element={<Guard><NewComplaint/></Guard>}/>
  <Route path="/admin" element={<Guard admin><AdminDashboard/></Guard>}/>
  <Route path="/admin/complaints" element={<Guard admin><AdminComplaints/></Guard>}/>
  <Route path="*" element={<Navigate to={user?(user.role==="admin"?"/admin":"/"):"/login"} replace/>}/>
 </Routes>;
}
