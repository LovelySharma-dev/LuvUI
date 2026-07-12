import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"
import NotFound from "./pages/NotFound"
import PricingPage from "./pages/PricingPage";
import ComponentDetails from "./pages/ComponentDetails";
import Components from "./pages/Components"
import AIStudio from "./pages/AIStudio";
import GenerationHistory from "./pages/GenerationHistory";
import PaymentHistory from "./pages/PaymentHistory";
import ProfilePage from "./pages/ProfilePage";
import AdminPanel from "./pages/AdminPanel";
import Documentation from "./pages/Documentation"
import ProtectedRoute from "./components/auth/ProtectedRoute";
import PublicRoute from "./components/auth/PublicRoute";

// Wrapper components
const LoginPage = () => (
    <PublicRoute>
        <Login/>
    </PublicRoute>
)

const SignupPage = () => (
    <PublicRoute>
        <Signup/>
    </PublicRoute>
)

const ProtectedDashboardLayout = () => (
    <ProtectedRoute>
        <DashboardLayout/>
    </ProtectedRoute>
)
const router = createBrowserRouter([
    {
        path: "/",
        Component: PublicLayout,
        children: [
            {index: true,
                Component: Landing
            },
            {path: "pricing", Component: PricingPage},
            {path: "docs", Component:Documentation},
            {path: "components", Component: Components},
            {path: "components/:slug", Component: ComponentDetails}
        ]
    },
    {
        path: "/login",
        element: <LoginPage/>
    },
    {
        path: "/signup",
        element: <SignupPage/>
    },
    {
        path: "/dashboard",
       element: <ProtectedDashboardLayout/>
       ,
        children: [
            {
                index: true,
                Component: Dashboard
            },
             { path: "components", Component: Components },
            {path: "studio", Component: AIStudio},
            {path: "history", Component: GenerationHistory},
            {path: "payments", Component: PaymentHistory},
            {path: "profile", Component: ProfilePage},
            {path: "admin", Component: AdminPanel}
        ]
    },
    {
        path: "*",
        Component: NotFound
    }
])

export default router