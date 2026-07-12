import { useNavigate } from "react-router-dom";
import Dropdown from "../ui/Dropdown";
import Avatar from "../ui/Avatar";

const UserMenu = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <Dropdown
      trigger={
        <button className="rounded-full transition hover:opacity-80">
          <Avatar
            src={user?.avatar}
            alt={user?.fullName}
          />
        </button>
      }
      items={[
        {
          label: "Profile",
          onClick: () => navigate("/dashboard/profile"),
        },
        {
          label: "Payments",
          onClick: () => navigate("/dashboard/payments"),
        },
        {
          label: "Logout",
          onClick: onLogout,
        },
      ]}
    />
  );
};

export default UserMenu;