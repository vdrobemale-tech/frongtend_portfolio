import { HiMenu, HiLogout } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { removeToken } from "../../utils/authHelpers";

export default function AdminNavbar({ title, onMenu }) {
  const navigate = useNavigate();
  const logout = () => {
    removeToken();
    navigate("/admin/login", { replace: true });
  };
  return (
    <header className="bg-surface border-b border-bordercol px-6 py-4 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="lg:hidden text-textprimary text-2xl">
          <HiMenu />
        </button>
        <h1 className="font-mono text-textprimary">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden sm:inline-flex items-center gap-2 text-xs px-2 py-1 rounded-full bg-success/10 text-success font-mono">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          Online
        </span>
        <span className="hidden sm:inline text-textmuted text-sm">Rishi Kumar</span>
        <button onClick={logout} className="text-textmuted hover:text-error text-xl" aria-label="Logout">
          <HiLogout />
        </button>
      </div>
    </header>
  );
}
