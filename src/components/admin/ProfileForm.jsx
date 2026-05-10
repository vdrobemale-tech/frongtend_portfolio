import { useEffect } from "react";
import { useForm } from "react-hook-form";

const inputCls =
  "w-full bg-surface2 border border-bordercol rounded-lg p-3 text-textprimary placeholder:text-textmuted focus:outline-none focus:border-accent focus:glow font-sans";

export default function ProfileForm({ profile, onSave, saving }) {
  const { register, handleSubmit, reset } = useForm({ defaultValues: profile });

  useEffect(() => {
    reset(profile);
  }, [profile, reset]);

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-4">
      <div>
        <label className="text-xs text-textmuted font-mono">Full Name *</label>
        <input className={inputCls} {...register("name", { required: true })} />
      </div>
      <div>
        <label className="text-xs text-textmuted font-mono">Bio *</label>
        <textarea rows={4} className={inputCls} {...register("bio", { required: true })} />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-textmuted font-mono">GitHub URL</label>
          <input className={inputCls} {...register("github")} />
        </div>
        <div>
          <label className="text-xs text-textmuted font-mono">LinkedIn URL</label>
          <input className={inputCls} {...register("linkedin")} />
        </div>
      </div>
      <div>
        <label className="text-xs text-textmuted font-mono">Email</label>
        <input className={inputCls} {...register("email")} />
      </div>
      <div>
        <label className="text-xs text-textmuted font-mono">Current BTech Year *</label>
        <select className={inputCls} {...register("year", { required: true, valueAsNumber: true })}>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
        <p className="text-xs text-textmuted mt-1">
          This updates "Year X of 4" shown on your portfolio.
        </p>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="w-full bg-accent text-background rounded-lg py-3 font-semibold hover:glow disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save Profile"}
      </button>
    </form>
  );
}
