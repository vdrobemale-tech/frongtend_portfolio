import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiPencil, HiTrash, HiPlus } from "react-icons/hi";
import api from "../../utils/api";
import EducationForm from "../../components/admin/EducationForm.jsx";

export default function ManageEducation() {
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmId, setConfirmId] = useState(null);

  const load = () =>
    api.get("/api/education").then(({ data }) => Array.isArray(data) && setList(data)).catch(() => {});

  useEffect(() => {
    load();
  }, []);

  const onSave = async (data) => {
    setSaving(true);
    try {
      if (editing?.id) {
        await api.put(`/api/education/${editing.id}`, data);
        toast.success("Entry updated!");
      } else {
        await api.post("/api/education", data);
        toast.success("Entry added!");
      }
      setEditing(null);
      setShowForm(false);
      load();
    } catch (_) {
      toast.error("Save failed");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    try {
      await api.delete(`/api/education/${confirmId}`);
      toast.success("Deleted");
      setConfirmId(null);
      load();
    } catch (_) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-bold text-white font-mono">Education Timeline</h2>
        <p className="text-textmuted text-sm">
          Update your BTech year here every year to keep your portfolio current.
        </p>
      </div>

      <button
        onClick={() => { setEditing(null); setShowForm(true); }}
        className="flex items-center gap-2 px-4 py-2 bg-accent text-background rounded-lg hover:glow"
      >
        <HiPlus /> Add Entry
      </button>

      <div className="space-y-3">
        {list.length === 0 ? (
          <p className="text-textmuted text-sm">No entries yet.</p>
        ) : list.map((e) => {
          const isProgress = e.status === "In Progress";
          return (
            <div key={e.id} className="bg-surface border border-bordercol rounded-xl p-4 flex items-center gap-4">
              <span className={`w-3 h-3 rounded-full ${isProgress ? "bg-accent animate-pulse-glow" : "bg-textmuted"}`} />
              <div className="flex-1">
                <p className="text-white font-medium">{e.institution}</p>
                <p className="text-textmuted text-xs">
                  {e.degree} · {e.start_year}{e.end_year ? `–${e.end_year}` : ""} · {e.grade}
                </p>
                {isProgress && (
                  <span className="inline-block text-[10px] mt-1 px-2 py-0.5 rounded bg-success/10 text-success font-mono">
                    In Progress
                  </span>
                )}
              </div>
              <button onClick={() => { setEditing(e); setShowForm(true); }} className="text-accent" aria-label="Edit">
                <HiPencil />
              </button>
              <button onClick={() => setConfirmId(e.id)} className="text-error" aria-label="Delete">
                <HiTrash />
              </button>
            </div>
          );
        })}
      </div>

      {showForm && (
        <EducationForm
          entry={editing}
          saving={saving}
          onSave={onSave}
          onCancel={() => { setEditing(null); setShowForm(false); }}
        />
      )}

      {confirmId && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-bordercol rounded-xl p-6 max-w-sm w-full">
            <h4 className="text-white font-mono mb-2">Delete entry?</h4>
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
