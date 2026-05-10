import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { HiPencil, HiTrash } from "react-icons/hi";
import api from "../../utils/api";

function StatCard({ label, value, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-surface border-t-2 border-accent rounded-xl p-5"
    >
      <p className="text-3xl font-bold text-accent font-mono">{value}</p>
      <p className="text-xs text-textmuted mt-1">{label}</p>
    </motion.div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, websites: 0, apps: 0, year: 2 });
  const [recent, setRecent] = useState([]);
  const [confirmId, setConfirmId] = useState(null);

  const reload = () => {
    api.get("/api/admin/stats").then(({ data }) => data && setStats(data)).catch(() => {});
    api.get("/api/projects").then(({ data }) => Array.isArray(data) && setRecent(data.slice(-5).reverse())).catch(() => {});
  };

  useEffect(reload, []);

  const remove = async () => {
    try {
      await api.delete(`/api/projects/${confirmId}`);
      toast.success("Project deleted");
      setConfirmId(null);
      reload();
    } catch (_) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white font-mono">Dashboard</h2>
        <p className="text-textmuted">Welcome back, Rishi 👋</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Projects" value={stats.total ?? recent.length} delay={0.0} />
        <StatCard label="Websites" value={stats.websites ?? 0} delay={0.1} />
        <StatCard label="Apps" value={stats.apps ?? 0} delay={0.2} />
        <StatCard label="Current Year" value={`${stats.year ?? 2}/4`} delay={0.3} />
      </div>

      <div className="bg-surface border border-bordercol rounded-xl">
        <div className="flex items-center justify-between p-5 border-b border-bordercol">
          <h3 className="font-mono text-textprimary">Recent Projects</h3>
          <Link to="/admin/projects" className="text-accent text-sm hover:underline">View All →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-textmuted">
              <tr className="text-left">
                <th className="p-4">Name</th>
                <th className="p-4">Type</th>
                <th className="p-4">Tech</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recent.length === 0 ? (
                <tr><td colSpan={4} className="p-6 text-center text-textmuted">No projects yet.</td></tr>
              ) : recent.map((p) => (
                <tr key={p.id || p.name} className="border-t border-bordercol hover:bg-surface2">
                  <td className="p-4 text-textprimary">{p.name}</td>
                  <td className="p-4">
                    <span className="text-xs px-2 py-1 rounded bg-accent/15 text-accent font-mono">
                      {p.type}
                    </span>
                  </td>
                  <td className="p-4 text-textmuted text-xs">
                    {(p.tech_stack || []).slice(0, 2).join(" · ")}
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => navigate("/admin/projects")} className="text-accent mr-3" aria-label="Edit">
                      <HiPencil />
                    </button>
                    <button onClick={() => setConfirmId(p.id)} className="text-error" aria-label="Delete">
                      <HiTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "+ Add Project", to: "/admin/projects" },
          { label: "Update Profile", to: "/admin/profile" },
          { label: "Update Year", to: "/admin/education" },
        ].map((a) => (
          <Link
            key={a.to}
            to={a.to}
            className="bg-surface2 border border-bordercol rounded-xl p-4 text-center font-mono text-textprimary hover:border-accent hover:text-accent"
          >
            {a.label}
          </Link>
        ))}
      </div>

      {confirmId && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-bordercol rounded-xl p-6 max-w-sm w-full">
            <h4 className="text-white font-mono mb-2">Delete project?</h4>
            <p className="text-textmuted text-sm mb-4">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmId(null)} className="flex-1 border border-bordercol rounded py-2 text-textmuted">
                Cancel
              </button>
              <button onClick={remove} className="flex-1 bg-error text-white rounded py-2">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
