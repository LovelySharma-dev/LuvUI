import Card from "../ui/Card";

const RecentActivity = ({ activities = [] }) => {
  return (
    <Card title="Recent Activity">
      <div className="space-y-3 text-sm text-[var(--muted-foreground)]">
        {activities.length ? (
          activities.map((activity, index) => (
            <p key={index}>• {activity}</p>
          ))
        ) : (
          <p>No recent activity.</p>
        )}
      </div>
    </Card>
  );
};

export default RecentActivity;