import Card from "../ui/Card";
import Button from "../ui/Button";
import { useNavigate } from "react-router-dom";
import { Boxes, Sparkles, LogOut } from "lucide-react";
import Spinner from "../ui/Spinner";
const QuickActions = ({ isLoggingOut, onLogout }) => {
  const navigate = useNavigate();
  return (
    <Card title="Quick Actions">
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => navigate("/components")}
        >
          <Boxes size={18} />
          Browse Components</Button>

        <Button variant="secondary" onClick={() => navigate("/dashboard/studio")}>
          <Sparkles size={18}/>
          AI Studio
        </Button>

        <Button
          variant="destructive"
          loading={isLoggingOut}
          onClick={onLogout}
        >
          <LogOut size={18}/>
          Logout
        </Button>
      </div>
    </Card>
  );
};

export default QuickActions;