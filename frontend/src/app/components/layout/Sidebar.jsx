import {
  LayoutDashboard,
  Sparkles,
  Boxes,
  History,
  CreditCard,
  User,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "AI Studio",
    path: "/dashboard/studio",
    icon: Sparkles,
  },
  {
    name: "Components",
    path: "/dashboard/components",
    icon: Boxes,
  },
  {
    name: "History",
    path: "/dashboard/history",
    icon: History,
  },
  {
    name: "Payments",
    path: "/dashboard/payments",
    icon: CreditCard,
  },
  {
    name: "Profile",
    path: "/dashboard/profile",
    icon: User,
  },
];

const Sidebar = ({ isOpen }) => {
  return (
    <aside
      className={`min-h-screen
    transition-all duration-300
    border-r border-[var(--sidebar-border)]
    bg-[var(--sidebar)]
    overflow-hidden
    ${isOpen ? "w-64 p-6" : "w-20 p-4"}
  `}
    >
      <div className="mb-8 flex h-10 items-center justify-center">
        {isOpen ? (
          <h1 className="text-2xl font-bold">LuvUI</h1>
        ) : (
          <h1 className="text-2xl font-bold">L</h1>
        )}
      </div>

      <nav className="space-y-2">
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/dashboard"}
            className={({ isActive }) =>
              `flex items-center rounded-lg px-4 py-3 transition-all ${
                isOpen ? "gap-3 justify-start" : "justify-center"
              } ${
                isActive
                  ? "bg-[var(--sidebar-accent)] text-white"
                  : "text-[var(--sidebar-foreground)] hover:bg-[var(--muted)]"
              }`
            }
          >
            <Icon size={18} />
            <span
              className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
                isOpen ? "ml-0 w-auto opacity-100" : "w-0 opacity-0"
              }`}
            >
              {name}
            </span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
