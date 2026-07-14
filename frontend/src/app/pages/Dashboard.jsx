import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Coins, Boxes, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import StatCard from "../components/dashboard/StatCard";
import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";
import RecentActivity from "../components/dashboard/RecentActivity";
import QuickActions from "../components/dashboard/QuickActions";
import { stats, activities } from "../../data/dashboard";
import EmptyDashboard from "../components/dashboard/EmptyDashboard";
import Spinner from "../components/ui/Spinner";
import CreditCard from "../components/dashboard/CreditCard";
const icons = {
  credits: <Coins size={28} />,
  components: <Boxes size={28} />,
  aiGenerations: <Sparkles size={28} />,
};
const Dashboard = () => {
  const { authUser, isCheckingAuth, setAuthUser } = useAuth();

  const navigate = useNavigate();

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await api.post("/auth/logout");

      setAuthUser(null);

      navigate("/login");
    } catch (error) {
      console.log(error.response?.data);
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (isCheckingAuth) {
    return (
      <PageContainer className="flex min-h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </PageContainer>
    );
  }
  const dashboardStats = stats
  .filter((stat) => stat.key !== "credits")
  .map((stat) => ({
    ...stat,
    icon: icons[stat.key],
  }));
  return (
    <PageContainer className="space-y-8 py-8">
      <PageHeader
        title={`Welcome, ${authUser?.fullName} 👋`}
        description="Ready to build something beautiful today?"
      />
      {activities.length === 0 ? (
        <EmptyDashboard />
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-3">
            <CreditCard
              credits={authUser?.credits ?? 0}
               maxCredits={authUser?.maxCredits ?? 100}
              
              
              onUpgrade={() => navigate("/dashboard/payments")}
            />

            {dashboardStats.map((stat) => (
                <StatCard key={stat.key} {...stat} />
              ))}
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <RecentActivity activities={activities} />

            <QuickActions isLoggingOut={isLoggingOut} onLogout={handleLogout} />
          </div>
        </>
      )}
    </PageContainer>
  );
};

export default Dashboard;
