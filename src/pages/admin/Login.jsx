import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { HiEye, HiEyeOff } from "react-icons/hi";
import api from "../../utils/api";
import { saveToken } from "../../utils/authHelpers";

export default function Login() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(0);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async ({ email, password }) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/admin/login", { email, password });
      const token = data?.token || data?.access_token;
      if (!token) throw new Error("no token");
      saveToken(token);
      toast.success("Welcome back, Rishi!");
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setShake((s) => s + 1);
      toast.error(err?.response?.status === 401 ? "Invalid password" : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-50" />
      <motion.div
        key={shake}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1, x: shake ? [0, -12, 12, -12, 0] : 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md bg-surface border border-bordercol rounded-2xl p-8 glow"
      >
        <p className="text-3xl font-mono text-accent glow-text">&gt;_</p>
        <h1 className="text-2xl font-bold text-accent font-mono mt-2">Admin Access</h1>
        <p className="text-textmuted text-xs mb-6">Rishi Kumar · Portfolio Control Panel</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="admin@email.com"
              autoComplete="username"
              {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })}
              className="w-full bg-surface2 border border-bordercol rounded-lg p-3 text-textprimary focus:outline-none focus:border-accent focus:glow"
            />
            {errors.email && <p className="text-error text-xs mt-1">Valid email required</p>}
          </div>

          <div>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="Enter admin password"
                autoComplete="current-password"
                {...register("password", { required: true })}
                className="w-full bg-surface2 border border-bordercol rounded-lg p-3 pr-12 text-textprimary focus:outline-none focus:border-accent focus:glow"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-textmuted text-xl"
              >
                {show ? <HiEyeOff /> : <HiEye />}
              </button>
            </div>
            {errors.password && <p className="text-error text-xs mt-1">Password required</p>}
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            type="submit"
            className="w-full bg-accent text-background font-semibold rounded-lg py-3 hover:glow disabled:opacity-60"
          >
            {loading ? "Authenticating..." : "Login →"}
          </motion.button>
        </form>

        <p className="text-textmuted text-[10px] text-center mt-6 font-mono">
          Authorized personnel only.
        </p>
      </motion.div>
    </div>
  );
}
