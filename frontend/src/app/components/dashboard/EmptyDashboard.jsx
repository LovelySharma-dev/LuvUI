import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import Card from "../ui/Card";
import Button from "../ui/Button";

const EmptyDashboard = () => {
  return (
    <Card className="py-12">
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 rounded-full bg-[var(--primary-glow)] p-4 text-[var(--primary)]">
          <Sparkles size={32} />
        </div>

        <h2 className="text-2xl font-semibold">
          Your dashboard is empty
        </h2>

        <p className="mt-2 max-w-md text-[var(--muted-foreground)]">
          You haven't generated any components yet. Start by creating your first
          component with AI or browse the component library.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/dashboard/studio">
            <Button>Generate Component</Button>
          </Link>

          <Link to="/dashboard/components">
            <Button variant="secondary">
              Browse Components
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default EmptyDashboard;