import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { HiPencil, HiTrash, HiPlus } from "react-icons/hi";
import api from "../../utils/api";
import ProjectForm from "../../components/admin/ProjectForm.jsx";

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [confirmId, setConfirmId] = useState(null);

  const load = () =>
    api.get("/api/projects").then(({ data }) => Array.isArray(data) && setProjects(data)).catch(() => {});

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(
    () => projects.filter((p) => p.name?.toLowerCase().includes(search.toLowerCase())),
    [projects, search]
  );

  const onSave = async (form) => {
    setSaving(true);
    try {
      if (editing?.id) {
        await api.put(`/api/projects/${editing.id}`, form);
        toast.success("Project updated!");
      } else {
        await api.post("/api/projects", form);
        toast.success("Project added!");
        setEditing(null);
      }
      load();
    } catch (_) {
      toast.error("Save failed");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    try {
      await api.delete(`/api/projects/${confirmId}`);
      toast.success("Deleted");
      setConfirmId(null);
      if (editing?.id === confirmId) setEditing(null);
      load();
    } catch (_) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left list */}
      <div className="lg:w-80 shrink-0">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-mono text-white">
            All Projects <span className="text-textmuted text-xs">({projects.length})</span>
          </h2>
          <button
            onClick={() => setEditing({})}
            className="flex items-center gap-1 text-accent text-sm hover:underline"
          >
            <HiPlus /> New
          </button>
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search…"
          className="w-full bg-surface2 border border-bordercol rounded-lg p-2 mb-3 text-sm text-textprimary focus:outline-none focus:border-accent"
        />

        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
          {filtered.length === 0 ? (
            <p className="text-textmuted text-sm">No projects.</p>
          ) : filtered.map((p) => (
            <div
              key={p.id || p.name}
              className={`bg-surface border rounded-lg p-3 flex items-center justify-between ${
                editing?.id === p.id ? "border-l-[3px] border-accent" : "border-bordercol"
              }`}
            >
              <div>
                <p className="text-textprimary text-sm font-medium">{p.name}</p>
                <span className="text-[10px] px-2 py-0.5 rounded bg-accent/15 text-accent font-mono">
                  {p.type}
                </span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditing(p)} className="text-accent" aria-label="Edit">
                  <HiPencil />
                </button>
                <button onClick={() => setConfirmId(p.id)} className="text-error" aria-label="Delete">
                  <HiTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1">
        <ProjectForm
          project={editing}
          saving={saving}
          onSave={onSave}
          onCancel={() => setEditing(null)}
        />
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
