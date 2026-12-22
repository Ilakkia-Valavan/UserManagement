
const API_BASE_URL = "http://localhost:8081/api";

// Retrieve a fresh CSRF token from the backend.
async function getCsrfToken() {
    const response = await fetch(`${API_BASE_URL}/auth/csrf`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Could not retrieve security token.");
    }

    // The backend sets this cookie through CookieCsrfTokenRepository.
    const csrfCookie = document.cookie
        .split("; ")
        .find((cookie) => cookie.startsWith("XSRF-TOKEN="));

    if (!csrfCookie) {
        throw new Error("CSRF token cookie was not found.");
    }

    return decodeURIComponent(csrfCookie.substring("XSRF-TOKEN=".length));
}

async function apiRequest(endpoint, options = {}) {
    const method = (options.method || "GET").toUpperCase();

    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };

    // CSRF tokens are required for requests that modify data.
    if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
        const csrfToken = await getCsrfToken();
        headers["X-XSRF-TOKEN"] = csrfToken;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        method,
        credentials: "include",
        headers,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        const message =
            data?.error ||
            data?.message ||
            "Something went wrong. Please try again.";

        throw new Error(message);
    }

    return data;
}

export const registerUser = (userData) =>
    apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData),
    });

export const loginUser = (credentials) =>
    apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
    });

export const getCurrentUser = () =>
    apiRequest("/auth/me");

export const logoutUser = () =>
    apiRequest("/auth/logout", {
        method: "POST",
    });

export async function deleteAccount() {
    return apiRequest("/auth/account", {
        method: "DELETE",
    });
}