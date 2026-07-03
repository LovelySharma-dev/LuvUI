import { createBrowserRouter } from "react-router";
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"
import NotFound from "./pages/NotFound"
import PricingPage from "./pages/PricingPage";
import ComponentsLibrary from "./pages/ComponentsLibrary";
import ComponentDetails from "./pages/ComponentDetails";
import AIStudio from "./pages/AIStudio";
import GenerationHistory from "./pages/GenerationHistory";
import PaymentHistory from "./pages/PaymentHistory";
import ProfilePage from "./pages/ProfilePage";
import AdminPanel from "./pages/AdminPanel";

const router = createBrowserRouter([
    {
        path: "/",
        Component: PublicLayout,
        children: [
            {index: true,
                Component: Landing
            },
            {path: "pricing", Component: Landing},
            {path: "docs", Component: PricingPage},
            {path: "components", Component: ComponentsLibrary},
            {path: "components/:slug", Component: ComponentDetails}
        ]
    },
    {
        path: "/login",
        Component: Login
    },
    {
        path: "/signup",
        Component: Signup
    },
    {
        path: "/dashboard",
        Component: DashboardLayout,
        children: [
            {
                index: true,
                element: Dashboard
            },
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