import { Link } from "react-router-dom";

function Dashboard() {
    return (
        <div className="dashboard">
            <nav className="navbar">
                <h2>User Management</h2>

                <div className="navbar-links">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/profile">Profile</Link>
                </div>
            </nav>

            <main className="dashboard-content">
                <h1>Welcome!</h1>
                <p>You are successfully logged in.</p>
            </main>
        </div>
    );
}

export default Dashboard;