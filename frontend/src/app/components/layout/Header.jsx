import Avatar from "../ui/Avatar";
import Badge from "../ui/Badge";
import { useAuth } from "../../../context/AuthContext";

const Header = () => {
  const { authUser } = useAuth();

  return (
    <header className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--background)] px-8 py-4">

      <div>
        <h1 className="text-xl font-bold">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-4">

        <Badge variant="accent">
          {authUser?.credits} Credits
        </Badge>

        <Avatar
          src={authUser?.avatar}
          alt={authUser?.fullName}
        />

      </div>

    </header>
  );
};

export default Header;