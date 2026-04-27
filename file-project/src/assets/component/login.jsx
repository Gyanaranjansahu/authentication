import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Create } from "../context/context.jsx";

export default function Login() {
  const { email, setEmail, password, setPassword, setUser, registeredUser } = useContext(Create);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    const storedUser = registeredUser || (typeof window !== "undefined" ? JSON.parse(localStorage.getItem("authRegisteredUser")) : null);

    if (!storedUser) {
      setError("No registered user found. Please sign up first.");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      setError("");
      setUser(storedUser);
      navigate("/dashboard");
      return;
    }

    setError("Email or password does not match our records.");
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "radial-gradient(circle at top, #92a8d1 0%, #1e3a8a 50%, #0f172a 100%)", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 480, background: "rgba(255, 255, 255, 0.95)", borderRadius: 28, boxShadow: "0 32px 80px rgba(15, 23, 42, 0.2)", overflow: "hidden" }}>
        <div style={{ padding: "40px 32px", textAlign: "center", background: "linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)", color: "#ffffff" }}>
          <p style={{ margin: 0, textTransform: "uppercase", letterSpacing: "0.2em", fontSize: 12, opacity: 0.9 }}>Welcome back</p>
          <h1 style={{ margin: "16px 0 0", fontSize: "2.4rem", lineHeight: 1.05 }}>Login to your account</h1>
        </div>

        <div style={{ padding: "32px 28px" }}>
          <p style={{ margin: 0, color: "#475569", fontSize: 16, textAlign: "center" }}>Enter your credentials to continue to the dashboard.</p>

          <form onSubmit={handleSubmit} style={{ marginTop: 28, display: "grid", gap: 18 }}>
            <label style={{ display: "grid", gap: 8, color: "#0f172a", fontWeight: 600 }}>
              Email
              <input
                style={{ width: "100%", padding: "14px 16px", borderRadius: 16, border: "1px solid #cbd5e1", background: "#f8fafc", outline: "none", fontSize: 15 }}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>

            <label style={{ display: "grid", gap: 8, color: "#0f172a", fontWeight: 600 }}>
              Password
              <input
                style={{ width: "100%", padding: "14px 16px", borderRadius: 16, border: "1px solid #cbd5e1", background: "#f8fafc", outline: "none", fontSize: 15 }}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </label>

            <button
              type="submit"
              style={{ width: "100%", padding: "14px 16px", borderRadius: 16, border: "none", background: "#2563eb", color: "#ffffff", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 18px 32px rgba(37, 99, 235, 0.24)" }}
            >
              Log in
            </button>

            {error && (
              <p style={{ margin: 0, color: "#dc2626", textAlign: "center", fontWeight: 600 }}>{error}</p>
            )}
          </form>

          <div style={{ marginTop: 24, textAlign: "center", color: "#64748b" }}>
            New here? <Link to="/signup" style={{ color: "#2563eb", fontWeight: 700 }}>Create an account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
