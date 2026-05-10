import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "./pages/portfolio/Home.jsx";
import Login from "./pages/admin/Login.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import ManageProjects from "./pages/admin/ManageProjects.jsx";
import ManageProfile from "./pages/admin/ManageProfile.jsx";
import ManageEducation from "./pages/admin/ManageEducation.jsx";
import ProtectedRoute from "./components/shared/ProtectedRoute.jsx";
import AdminSidebar from "./components/admin/AdminSidebar.jsx";
import AdminNavbar from "./components/admin/AdminNavbar.jsx";
import { useState } from "react";

function AdminLayout({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-textprimary">
      <AdminSidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:ml-60">
        <AdminNavbar title={title} onMenu={() => setOpen(true)} />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}

const guard = (title, El) => (
  <ProtectedRoute>
    <AdminLayout title={title}>
      <El />
    </AdminLayout>
  </ProtectedRoute>
);

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0f0f1a",
            color: "#e2e8f0",
            border: "1px solid #1e293b",
            fontFamily: "Inter, sans-serif",
          },
          success: { iconTheme: { primary: "#10b981", secondary: "#0a0a0f" } },
          error: { iconTheme: { primary: "#ef4444", secondary: "#0a0a0f" } },
        }}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/dashboard" element={guard("Dashboard", Dashboard)} />
        <Route path="/admin/projects" element={guard("Projects", ManageProjects)} />
        <Route path="/admin/profile" element={guard("Profile", ManageProfile)} />
        <Route path="/admin/education" element={guard("Education", ManageEducation)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
