import Avatar from "../ui/Avatar";
import Badge from "../ui/Badge";
import Dropdown from "../ui/Dropdown";
import UserMenu from "../shared/UserMenu";
import Button from "../ui/Button";
import { useAuth } from "../../../context/AuthContext";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
const Header = ({ isSidebarOpen, toggleSidebar, handleLogout }) => {
  const { authUser } = useAuth();

  return (
    <header className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--background)] px-8 py-4">
      <button
        onClick={toggleSidebar}
        className="rounded-lg p-2 hover:bg-[var(--muted)]"
      >
        {isSidebarOpen ? (
          <PanelLeftClose size={20} />
        ) : (
          <PanelLeftOpen size={20} />
        )}
      </button>
      <div>
        <h1 className="text-xl font-bold">Dashboard</h1>
      </div>

      <div className="flex items-center gap-4">
        <Badge variant="accent">{authUser?.credits} Credits</Badge>

        <UserMenu user={authUser} onLogout={handleLogout} />
      </div>
    </header>
  );
};

export default Header;
