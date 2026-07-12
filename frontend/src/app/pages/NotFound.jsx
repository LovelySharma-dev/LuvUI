import { Link } from "react-router-dom";
import { TriangleAlert } from "lucide-react";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Logo from "../components/layout/Logo";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--background)] px-6">
      <Card className="w-full max-w-lg p-10 text-center animate-fade-scale">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>

        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--destructive-muted)] text-[var(--destructive)]">
            <TriangleAlert size={40} />
          </div>
        </div>

        <h1 className="text-7xl font-extrabold text-[var(--primary)]">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-[var(--foreground)]">
          Page Not Found
        </h2>

        <p className="mt-3 text-[var(--muted-foreground)]">
          The page you're looking for doesn't exist, was moved, or the URL is incorrect.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/">
            <Button>Go Home</Button>
          </Link>

          <Link to="/dashboard">
            <Button variant="outline">
              Dashboard
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default NotFound;