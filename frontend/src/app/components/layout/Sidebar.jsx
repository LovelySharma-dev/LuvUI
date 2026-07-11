import { NavLink } from "react-router-dom";

const links = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "AI Studio", path: "/dashboard/studio" },
  { name: "Components", path: "/components" },
  { name: "History", path: "/dashboard/history" },
  { name: "Payments", path: "/dashboard/payments" },
  { name: "Profile", path: "/dashboard/profile" },
];

const Sidebar = () => {
  return (
    <aside className="w-64 border-r border-[var(--sidebar-border)] bg-[var(--sidebar)] p-6">

      <div className="mb-8 text-2xl font-bold">
        LuvUI
      </div>

      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `
              block rounded-lg px-4 py-3 transition-all
              ${
                isActive
                  ? "bg-[var(--sidebar-accent)] text-white"
                  : "text-[var(--sidebar-foreground)] hover:bg-[var(--muted)]"
              }
            `
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

    </aside>
  );
};

export default Sidebar;