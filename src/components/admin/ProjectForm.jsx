import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { HiX } from "react-icons/hi";

const inputCls =
  "w-full bg-surface2 border border-bordercol rounded-lg p-3 text-textprimary placeholder:text-textmuted focus:outline-none focus:border-accent focus:glow font-sans";

export default function ProjectForm({ project, onSave, onCancel, saving }) {
  const editing = Boolean(project?.id);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      type: "Website",
      github_url: "",
      live_url: "",
      visible: true,
    },
  });

  useEffect(() => {
    if (project) {
      reset({
        name: project.name || "",
        description: project.description || "",
        type: project.type || "Website",
        github_url: project.github_url || "",
        live_url: project.live_url || "",
        visible: project.visible !== false,
      });
      setTags(Array.isArray(project.tech_stack) ? project.tech_stack : []);
    } else {
      reset({ name: "", description: "", type: "Website", github_url: "", live_url: "", visible: true });
      setTags([]);
    }
  }, [project, reset]);

  const addTag = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const v = tagInput.trim();
      if (v && !tags.includes(v)) setTags([...tags, v]);
      setTagInput("");
    }
  };

  const submit = (data) => onSave({ ...data, tech_stack: tags });

  return (
    <form onSubmit={handleSubmit(submit)} className="bg-surface border border-bordercol rounded-xl p-6 space-y-4">
      <h2 className="font-mono text-white text-lg">
        {editing ? `Edit: ${project.name}` : "Add New Project"}
      </h2>

      <div>
        <label className="text-xs text-textmuted font-mono">Project Name *</label>
        <input className={inputCls} {...register("name", { required: true })} />
        {errors.name && <p className="text-error text-xs mt-1">Required</p>}
      </div>

      <div>
        <label className="text-xs text-textmuted font-mono">Description *</label>
        <textarea rows={3} className={inputCls} {...register("description", { required: true })} />
        {errors.description && <p className="text-error text-xs mt-1">Required</p>}
      </div>

      <div>
        <label className="text-xs text-textmuted font-mono">Type *</label>
        <select className={inputCls} {...register("type", { required: true })}>
          <option value="Website">Website</option>
          <option value="App">App</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-textmuted font-mono">Tech Stack * (Enter to add)</label>
        <input
          className={inputCls}
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={addTag}
          placeholder="e.g. React, then Enter"
        />
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 px-2 py-1 rounded bg-accent/15 text-accent text-xs font-mono">
                {t}
                <button type="button" onClick={() => setTags(tags.filter((x) => x !== t))}>
                  <HiX />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-textmuted font-mono">GitHub URL</label>
          <input className={inputCls} {...register("github_url")} />
        </div>
        <div>
          <label className="text-xs text-textmuted font-mono">Live Demo URL</label>
          <input className={inputCls} {...register("live_url")} />
        </div>
      </div>

      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" {...register("visible")} className="accent-cyan-400 w-4 h-4" />
        <span className="text-textmuted">Show this project publicly</span>
      </label>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="flex-1 bg-accent text-background rounded-lg py-3 font-semibold hover:glow disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Project"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 border border-bordercol text-textmuted rounded-lg hover:text-textprimary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
