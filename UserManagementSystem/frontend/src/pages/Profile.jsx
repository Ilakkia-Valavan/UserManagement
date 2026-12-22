
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logoutUser, deleteAccount } from "../services/api";

function Profile() {

    const navigate = useNavigate();
    const { user, setUser } = useAuth();

    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");

    async function handleLogout() {
        try {
            await logoutUser();
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            setUser(null);
            navigate("/login", { replace: true });
        }
    }

    async function handleDeleteAccount() {

        const confirmed = window.confirm(
            "Are you sure you want to permanently delete your account? This action cannot be undone."
        );

        if (!confirmed) {
            return;
        }

        setDeleting(true);
        setError("");

        try {
            await deleteAccount();

            setUser(null);

            navigate("/login", {
                replace: true,
                state: {
                    message: "Your account has been successfully deleted."
                }
            });

        } catch (error) {
            setError(error.message || "Failed to delete your account.");
        } finally {
            setDeleting(false);
        }
    }

    function formatDate(date) {
        if (!date) return "Not available";

        const [year, month, day] = date.split("T")[0].split("-");

        return new Date(
            Number(year),
            Number(month) - 1,
            Number(day)
        ).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    }

    return (
        <div className="dashboard">
            <nav className="navbar">
                <h2>User Management</h2>

                <div className="navbar-links">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/profile">Profile</Link>
                </div>
            </nav>

            <main className="profile-content">
                <h1>My Profile</h1>
                <p className="subtitle">Your account information</p>

                <div className="profile-card">

                    <div className="profile-field">
                        <label>Full Name</label>
                        <p>{user?.name || "Not available"}</p>
                    </div>

                    <div className="profile-field">
                        <label>Email Address</label>
                        <p>{user?.email || "Not available"}</p>
                    </div>

                    <div className="profile-field">
                        <label>Date of Birth</label>
                        <p>{formatDate(user?.dateOfBirth)}</p>
                    </div>

                    <div className="profile-field">
                        <label>Date Joined</label>
                        <p>{formatDate(user?.dateJoined)}</p>
                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Log Out
                    </button>

                    <button
                        className="delete-account-button"
                        onClick={handleDeleteAccount}
                        disabled={deleting}
                    >
                        {deleting ? "Deleting Account..." : "Delete Account"}
                    </button>

                </div>
            </main>
        </div>
    );
}

export default Profile;
