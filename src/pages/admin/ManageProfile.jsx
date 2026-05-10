import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import api from "../../utils/api";
import ProfileForm from "../../components/admin/ProfileForm.jsx";
import { DEFAULT_PROFILE } from "../../hooks/usePortfolioData.js";

export default function ManageProfile() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [saving, setSaving] = useState(false);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    api.get("/api/profile").then(({ data }) => data && setProfile({ ...DEFAULT_PROFILE, ...data })).catch(() => {});
  }, []);

  const onSave = async (data) => {
    setSaving(true);
    try {
      await api.put("/api/profile", data);
      setProfile(data);
      toast.success("Profile updated!");
    } catch (_) {
      toast.error("Save failed");
    } finally {
      setSaving(false);
    }
  };

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setPhotoFile(f);
    setPhotoPreview(URL.createObjectURL(f));
  };

  const upload = async () => {
    if (!photoFile) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", photoFile); // ✅ FIX: "photo" → "file" (backend UploadFile = File(...) expect karta hai)
      const { data } = await api.post("/api/profile/photo", fd);
      // ✅ FIX: Content-Type header hata diya — browser khud multipart boundary set karta hai
      if (data?.photo_url) setProfile((p) => ({ ...p, photo_url: data.photo_url }));
      toast.success("Photo updated!");
      setPhotoFile(null);
    } catch (_) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const displayed = photoPreview || profile.photo_url;

  return (
    <div className="space-y-8 max-w-3xl">
      <h2 className="text-2xl font-bold text-white font-mono">Edit Profile</h2>

      <section className="bg-surface border border-bordercol rounded-xl p-6">
        <h3 className="font-mono text-textprimary mb-4">Profile Photo</h3>
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-[3px] border-accent glow flex items-center justify-center bg-surface2">
            {displayed ? (
              <img src={displayed} alt="profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl text-accent font-mono font-bold">RK</span>
            )}
          </div>
          <div className="space-y-2">
            <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="hidden" />
            <button
              onClick={() => fileRef.current?.click()}
              className="px-4 py-2 border border-bordercol text-textprimary rounded-lg hover:border-accent"
            >
              Choose New Photo
            </button>
            <button
              onClick={upload}
              disabled={!photoFile || uploading}
              className="ml-2 px-4 py-2 bg-accent text-background rounded-lg disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload Photo"}
            </button>
          </div>
        </div>
      </section>

      <section className="bg-surface border border-bordercol rounded-xl p-6">
        <h3 className="font-mono text-textprimary mb-4">Profile Info</h3>
        <ProfileForm profile={profile} onSave={onSave} saving={saving} />
      </section>
    </div>
  );
}