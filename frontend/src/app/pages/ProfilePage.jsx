import { User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";
import Card from "../components/ui/Card";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";

const ProfilePage = () => {
  const { authUser } = useAuth();

  return (
    <PageContainer className="space-y-8 py-8">
      <PageHeader
        title="Profile"
        description="Manage your account information."
      />

      <Card>
        <div className="flex items-center gap-6">
          <Avatar
            name={authUser?.fullName}
            size={72}
          />

          <div>
            <h2 className="text-2xl font-semibold">
              {authUser?.fullName}
            </h2>

            <p className="text-[var(--muted-foreground)]">
              {authUser?.email}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-[var(--muted-foreground)]">
              Credits
            </p>

            <p className="mt-1 text-xl font-semibold">
              {authUser?.credits ?? 0}
            </p>
          </div>

          <div>
            <p className="text-sm text-[var(--muted-foreground)]">
              Account Role
            </p>

            <p className="mt-1 text-xl font-semibold">
              {authUser?.role || "User"}
            </p>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <Button>
            Edit Profile
          </Button>

          <Button variant="secondary">
            Change Password
          </Button>
        </div>
      </Card>
    </PageContainer>
  );
};

export default ProfilePage;