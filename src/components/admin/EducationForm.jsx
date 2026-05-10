import { useEffect } from "react";
import { useForm } from "react-hook-form";

const inputCls =
  "w-full bg-surface2 border border-bordercol rounded-lg p-3 text-textprimary placeholder:text-textmuted focus:outline-none focus:border-accent focus:glow font-sans";

export default function EducationForm({ entry, onSave, onCancel, saving }) {
  const editing = Boolean(entry?.id);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      institution: "",
      degree: "",
      start_year: "",
      end_year: "",
      grade: "",
      status: "In Progress",
      order: 1,
    },
  });

  useEffect(() => {
    if (entry) {
      reset({
        institution: entry.institution || "",
        degree: entry.degree || "",
        start_year: entry.start_year || "",
        end_year: entry.end_year || "",
        grade: entry.grade || "",
        status: entry.status || "In Progress",
        order: entry.order ?? 1,
      });
    } else {
      reset({
        institution: "",
        degree: "",
        start_year: "",
        end_year: "",
        grade: "",
        status: "In Progress",
        order: 1,
      });
    }
  }, [entry, reset]);

  return (
    <form onSubmit={handleSubmit(onSave)} className="bg-surface border border-bordercol rounded-xl p-6 space-y-4">
      <h2 className="font-mono text-white text-lg">
        {editing ? `Edit: ${entry.institution}` : "Add Entry"}
      </h2>

      <div>
        <label className="text-xs text-textmuted font-mono">Institution Name *</label>
        <input className={inputCls} {...register("institution", { required: true })} />
        {errors.institution && <p className="text-error text-xs mt-1">Required</p>}
      </div>
      <div>
        <label className="text-xs text-textmuted font-mono">Degree / Class *</label>
        <input className={inputCls} {...register("degree", { required: true })} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-textmuted font-mono">Start Year *</label>
          <input type="number" className={inputCls} {...register("start_year", { required: true, valueAsNumber: true })} />
        </div>
        <div>
          <label className="text-xs text-textmuted font-mono">End Year</label>
          <input type="number" className={inputCls} {...register("end_year", { valueAsNumber: true })} />
        </div>
      </div>
      <div>
        <label className="text-xs text-textmuted font-mono">Grade / CGPA / Percentage *</label>
        <input className={inputCls} {...register("grade", { required: true })} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-textmuted font-mono">Status *</label>
          <select className={inputCls} {...register("status", { required: true })}>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>
        <div>
          <label className="text-xs text-textmuted font-mono">Display Order</label>
          <input type="number" className={inputCls} {...register("order", { valueAsNumber: true })} />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="flex-1 bg-accent text-background rounded-lg py-3 font-semibold hover:glow disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Entry"}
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
