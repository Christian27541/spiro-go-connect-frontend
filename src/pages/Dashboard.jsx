
import { Link } from "react-router-dom";
import CustomerDashboard from "./CustomerDashboard";
import RiderDashboard from "./RiderDashboard";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
    const { user } = useAuth();

    const role = String(
        user?.role ||
        user?.accountRole ||
        user?.userRole ||
        ""
    ).toUpperCase().replace("ROLE_", "");

    if (role === "CUSTOMER") {
        return <CustomerDashboard />;
    }

    if (role === "RIDER") {
        return <RiderDashboard />;
    }

    if (role === "ADMIN") {
        return <AdminDashboard />;
    }

    return (
        <div className="dashboard-container">
            <h2>Access denied</h2>
            <p>Your account role could not be identified.</p>
            <p>Please log out and sign in again.</p>
        </div>
    );
}

function AdminDashboard() {
    const { user } = useAuth();

    const managementItems = [
        {
            title: "Customers",
            description: "View and manage registered customers.",
            path: "/customers",
            icon: "👥"
        },
        {
            title: "Riders",
            description: "Manage rider profiles and accounts.",
            path: "/riders",
            icon: "🏍️"
        },
        {
            title: "Ride Requests",
            description: "Monitor customer ride requests.",
            path: "/ride-requests",
            icon: "🚕"
        },
        {
            title: "Stands",
            description: "Manage motorcycle operating stands.",
            path: "/stands",
            icon: "📍"
        },
        {
            title: "Service Types",
            description: "Manage available transport services.",
            path: "/service-types",
            icon: "🛠️"
        },
        {
            title: "Feedback",
            description: "Review customer feedback and ratings.",
            path: "/feedbacks",
            icon: "⭐"
        }
    ];

    return (
        <section className="dashboard-container">
            <div className="page-heading">
                <div>
                    <span className="section-label">
                        SPIRO GO CONNECT ADMINISTRATION
                    </span>

                    <h1>Administrator Dashboard</h1>

                    <p>
                        Welcome back,{" "}
                        {user?.firstName || user?.username || "Administrator"}.
                        Manage your platform from one central workspace.
                    </p>
                </div>
            </div>

            <div className="management-overview">
                <h2>Platform Management</h2>

                <p>
                    Choose a section to manage your platform records.
                </p>

                <div className="management-grid">
                    {managementItems.map((item) => (
                        <Link
                            to={item.path}
                            key={item.title}
                            className="management-card"
                        >
                            <span className="management-card-icon">
                                {item.icon}
                            </span>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                            <span className="management-card-link">
                                Open Management →
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Dashboard;
