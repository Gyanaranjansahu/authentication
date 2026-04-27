import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Create } from "../context/context.jsx";

export default function Signup() {
  const {
    names,
    setNames,
    email,
    setEmail,
    password,
    setPassword,
    imageUrl,
    setImageUrl,
    create,
  } = useContext(Create);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    create();
    navigate("/login");
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "linear-gradient(135deg, #0f172a 0%, #1e40af 45%, #3b82f6 100%)", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 520, background: "rgba(255, 255, 255, 0.96)", borderRadius: 28, boxShadow: "0 32px 80px rgba(15, 23, 42, 0.2)", overflow: "hidden" }}>
        <div style={{ padding: "40px 32px", textAlign: "center", background: "linear-gradient(135deg, #2563eb 0%, #60a5fa 100%)", color: "#ffffff" }}>
          <p style={{ margin: 0, textTransform: "uppercase", letterSpacing: "0.2em", fontSize: 12, opacity: 0.85 }}>New account</p>
          <h1 style={{ margin: "18px 0 0", fontSize: "2.4rem", lineHeight: 1.05 }}>Sign up beautifully</h1>
        </div>

        <div style={{ padding: "32px 28px" }}>
          <p style={{ margin: 0, color: "#475569", fontSize: 16, textAlign: "center" }}>Create your profile in seconds and add a profile image to personalize your dashboard.</p>

          <form onSubmit={handleSubmit} style={{ marginTop: 28, display: "grid", gap: 18 }}>
            <label style={{ display: "grid", gap: 8, color: "#0f172a", fontWeight: 600 }}>
              User Name
              <input
                style={{ width: "100%", padding: "14px 16px", borderRadius: 16, border: "1px solid #cbd5e1", background: "#f8fafc", outline: "none", fontSize: 15 }}
                type="text"
                value={names}
                onChange={(e) => setNames(e.target.value)}
                placeholder="John Doe"
                required
              />
            </label>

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
                placeholder="Enter a secure password"
                required
              />
            </label>

            <label style={{ display: "grid", gap: 8, color: "#0f172a", fontWeight: 600 }}>
              Profile Image URL
              <input
                style={{ width: "100%", padding: "14px 16px", borderRadius: 16, border: "1px solid #cbd5e1", background: "#f8fafc", outline: "none", fontSize: 15 }}
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/profile.jpg"
              />
            </label>

            {imageUrl && (
              <div style={{ marginBottom: 18, textAlign: "center" }}>
                <p style={{ marginBottom: 10, color: "#475569" }}>Preview</p>
                <img
                  src={imageUrl}
                  alt="Profile preview"
                  style={{ width: 140, height: 140, objectFit: "cover", borderRadius: "50%", border: "1px solid #e5e7eb" }}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}

            <button
              type="submit"
              style={{ width: "100%", padding: "14px 16px", borderRadius: 16, border: "none", background: "#2563eb", color: "#ffffff", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 18px 32px rgba(37, 99, 235, 0.24)" }}
            >
              Sign up
            </button>
          </form>

          <div style={{ marginTop: 24, textAlign: "center", color: "#64748b" }}>
            Already have an account? <Link to="/login" style={{ color: "#2563eb", fontWeight: 700 }}>Log in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
