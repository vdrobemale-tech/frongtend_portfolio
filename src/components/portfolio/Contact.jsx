import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";
import api from "../../utils/api";

function ContactCard({ icon, label, value, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="card-corp flex items-center gap-4 p-5 group"
    >
      <div className="w-11 h-11 rounded-md bg-navy text-gold flex items-center justify-center text-lg group-hover:bg-gold group-hover:text-navy transition">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-widest text-navy-mute">{label}</p>
        <p className="text-navy text-sm truncate">{value}</p>
      </div>
    </a>
  );
}

export default function Contact({ profile }) {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await api.post("/api/contact", data);
      toast.success("Message sent! I'll get back to you soon.");
      reset();
    } catch (_) {
      toast.error("Something went wrong. Email me directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full bg-paper border border-line rounded-md p-3 text-navy placeholder:text-navy-mute/70 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition";

  return (
    <section id="contact" className="py-28 px-6 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <p className="eyebrow mb-4">Contact</p>
        <h2 className="font-serif text-4xl md:text-5xl text-navy mb-3">Let's Work Together</h2>
        <p className="text-navy-mute mb-14 max-w-2xl">
          Open to internships, freelance projects, and meaningful collaborations.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left */}
          <div>
            <h3 className="font-serif text-2xl text-navy mb-6">Find Me On</h3>
            <div className="flex flex-col gap-3">
              <ContactCard
                icon={<FaGithub />}
                label="GitHub"
                value="github.com/rishigop763123-tech"
                href={profile.github}
              />
              <ContactCard
                icon={<FaLinkedin />}
                label="LinkedIn"
                value="Rishi Kumar"
                href={profile.linkedin}
              />
              {/* ✅ UPDATED: hardcoded email */}
              <ContactCard
                icon={<FaEnvelope />}
                label="Email"
                value="rishiroy763123@gmail.com"
                href="mailto:rishiroy763123@gmail.com"
              />
            </div>

            {/* ✅ UPDATED: download attribute added */}
            <a
              href="/resume.pdf"
              download="Rishi_Kumar_Resume.pdf"
              className="btn-navy-outline mt-5 w-full flex items-center justify-center gap-2 rounded-md p-3 uppercase tracking-widest text-xs font-medium"
            >
              <FaDownload /> Download Resume
            </a>
          </div>

          {/* Right */}
          <form onSubmit={handleSubmit(onSubmit)} className="card-corp p-7 flex flex-col gap-4">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-navy-mute">Name</label>
              <input
                {...register("name", { required: true, minLength: 2, maxLength: 100 })}
                placeholder="Your name"
                className={inputCls}
              />
              {errors.name && <p className="text-red-600 text-xs mt-1">Name is required (min 2 chars)</p>}
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-navy-mute">Email</label>
              <input
                type="email"
                {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/, maxLength: 255 })}
                placeholder="you@email.com"
                className={inputCls}
              />
              {errors.email && <p className="text-red-600 text-xs mt-1">Valid email required</p>}
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-navy-mute">Message</label>
              <textarea
                rows={5}
                {...register("message", { required: true, minLength: 10, maxLength: 1000 })}
                placeholder="Tell me about the role or project..."
                className={inputCls}
              />
              {errors.message && (
                <p className="text-red-600 text-xs mt-1">Message must be at least 10 characters</p>
              )}
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="btn-gold w-full rounded-md py-3 uppercase tracking-widest text-xs font-semibold disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}