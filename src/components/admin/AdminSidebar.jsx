import { NavLink, useNavigate } from "react-router-dom";
import { HiViewGrid, HiCode, HiUser, HiAcademicCap, HiLogout, HiExternalLink, HiX } from "react-icons/hi";
import { removeToken } from "../../utils/authHelpers";

const NAV = [
  { to: "/admin/dashboard", label: "Dashboard", Icon: HiViewGrid },
  { to: "/admin/projects", label: "Projects", Icon: HiCode },
  { to: "/admin/profile", label: "Profile", Icon: HiUser },
  { to: "/admin/education", label: "Education", Icon: HiAcademicCap },
];

export default function AdminSidebar({ open, onClose }) {
  const navigate = useNavigate();

  const logout = () => {
    removeToken();
    navigate("/admin/login", { replace: true });
  };

  const itemCls = ({ isActive }) =>
    `flex items-center gap-3 py-3 px-4 font-mono text-sm rounded-r ${
      isActive
        ? "bg-accent/10 border-l-[3px] border-accent text-accent"
        : "border-l-[3px] border-transparent text-textmuted hover:bg-accent/5 hover:text-textprimary"
    }`;

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}
      <aside
        className={`fixed top-0 left-0 bottom-0 w-60 bg-surface border-r border-bordercol z-50 flex flex-col transform transition-transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="p-5 border-b border-bordercol flex items-start justify-between">
          <div>
            <p className="font-mono text-accent text-lg glow-text">&lt;/&gt;</p>
            <p className="text-textmuted text-xs">Rishi Kumar</p>
          </div>
          <button onClick={onClose} className="lg:hidden text-textmuted text-xl">
            <HiX />
          </button>
        </div>

        <nav className="flex-1 py-4 space-y-1">
          {NAV.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} className={itemCls} onClick={onClose}>
              <Icon className="text-lg" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-bordercol space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm text-textmuted hover:text-accent font-mono"
          >
            <HiExternalLink /> View Portfolio
          </a>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-sm text-error hover:text-red-400 font-mono"
          >
            <HiLogout /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
