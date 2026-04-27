import { useContext } from "react";
import { Create } from "../context/context.jsx";

export default function Dashboard() {
  const { user, setUser } = useContext(Create);

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #111827 100%)", color: "#e2e8f0" }}>
        <p style={{ fontSize: 18 }}>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at top left, rgba(56, 189, 248, 0.18), transparent 28%), radial-gradient(circle at bottom right, rgba(59, 130, 246, 0.22), transparent 30%), #0f172a", padding: "40px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gap: 24 }}>
        <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, background: "rgba(15, 23, 42, 0.88)", border: "1px solid rgba(148, 163, 184, 0.15)", borderRadius: 24, padding: "20px 28px", boxShadow: "0 24px 60px rgba(15, 23, 42, 0.22)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 60, height: 60, borderRadius: "50%", overflow: "hidden", border: "2px solid rgba(56, 189, 248, 0.9)", background: "#1e293b" }}>
              {user.imageUrl ? (
                <img src={user.imageUrl} alt={`${user.name} profile`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", color: "#38bdf8", fontSize: 24, fontWeight: 700 }}>
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
              )}
            </div>
            <div>
              <div style={{ fontSize: 14, color: "#94a3b8" }}>Your account</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#f8fafc" }}>Welcome,❤️{user.name}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{ padding: "12px 24px", borderRadius: 9999, border: "none", background: "#38bdf8", color: "#0f172a", fontWeight: 700, cursor: "pointer", boxShadow: "0 18px 30px rgba(56, 189, 248, 0.24)" }}
          >
            Logout
          </button>
        </nav>

        <section style={{ display: "grid", gap: 20, background: "rgba(15, 23, 42, 0.88)", border: "1px solid rgba(148, 163, 184, 0.15)", borderRadius: 32, padding: "36px 40px", color: "#e2e8f0", boxShadow: "0 24px 60px rgba(15, 23, 42, 0.2)" }}>
          <div style={{ display: "grid", gap: 14, textAlign: "center" }}>
            <p style={{ margin: 0, textTransform: "uppercase", letterSpacing: "0.3em", color: "#60a5fa" }}>Dashboard</p>
            <h1 style={{ margin: 0, fontSize: "clamp(2rem, 3vw, 3rem)", lineHeight: 1.05 }}>
                Hii pal {user.name}!💀
            </h1>
            <p style={{ margin: 0, maxWidth: 680, marginInline: "auto", color: "#cbd5e1" }}>
              Enjoy a clean, modern workspace with your profile image in the navbar and fast logout access. This page is designed to feel calm, polished, and easy to use.
            </p>
          </div>

          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            {[
              { title: "Profile", description: "Your name and profile image are clearly visible in the navbar." },
              { title: "Quick logout", description: "Sign out instantly with a bright action button." },
              { title: "Clean layout", description: "A polished dark glass style with soft gradients and subtle glow." }
            ].map((card) => (
              <div key={card.title} style={{ padding: 24, borderRadius: 24, background: "rgba(255, 255, 255, 0.04)", border: "1px solid rgba(148, 163, 184, 0.12)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.02)" }}>
                <h2 style={{ margin: 0, marginBottom: 10, fontSize: 18, color: "#f8fafc" }}>{card.title}</h2>
                <p style={{ margin: 0, color: "#cbd5e1" }}>{card.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
