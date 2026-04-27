import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div style={{ minHeight: "100vh", padding: "40px 20px", background: "linear-gradient(135deg, #0f172a 0%, #2563eb 45%, #38bdf8 100%)" }}>
            <div style={{ maxWidth: 980, margin: "0 auto" }}>
                <section style={{ display: "grid", gap: 24, alignItems: "center", gridTemplateColumns: "1fr", background: "rgba(255,255,255,0.12)", borderRadius: 24, padding: "36px 32px", boxShadow: "0 30px 60px rgba(15, 23, 42, 0.25)", backdropFilter: "blur(16px)" }}>
                    <div style={{ color: "#f8fafc", textAlign: "center" }}>
                        <p style={{ margin: 0, fontSize: 14, letterSpacing: "0.24em", textTransform: "uppercase", opacity: 0.8 }}>Welcome</p>
                        <h1 style={{ margin: "18px 0", fontSize: "clamp(2.5rem, 4vw, 4rem)", lineHeight: 1.05 }}>Beautiful account access starts here.</h1>
                        <p style={{ maxWidth: 680, margin: "0 auto 28px", fontSize: 18, color: "rgba(248,250,252,0.82)" }}>
                            Sign in or create your profile to enjoy a simple, clean dashboard experience with profile image support and easy navigation.
                        </p>
                        <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
                            <Link to="/login" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 140, padding: "14px 22px", borderRadius: 9999, background: "#0ea5e9", color: "#ffffff", textDecoration: "none", fontWeight: 700, boxShadow: "0 16px 32px rgba(14, 165, 233, 0.24)" }}>
                                Login
                            </Link>
                            <Link to="/signup" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 140, padding: "14px 22px", borderRadius: 9999, background: "rgba(255,255,255,0.18)", color: "#f8fafc", textDecoration: "none", fontWeight: 700, border: "1px solid rgba(248,250,252,0.18)" }}>
                                Sign up
                            </Link>
                        </div>
                    </div>
                    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
                        {[
                            { title: "Fast access", description: "Quick login flow with a clear home page experience." },
                            { title: "Profile image", description: "Add an image URL and preview it instantly." },
                            { title: "Clean design", description: "Modern styling with soft shadows and rounded cards." },
                            { title: "Dashboard ready", description: "A simple post-login dashboard with logout support." }
                        ].map((card) => (
                            <div key={card.title} style={{ padding: 20, borderRadius: 20, background: "rgba(15, 23, 42, 0.85)", border: "1px solid rgba(255,255,255,0.08)", color: "#e2e8f0" }}>
                                <h3 style={{ margin: 0, marginBottom: 10, fontSize: 18 }}>{card.title}</h3>
                                <p style={{ margin: 0, color: "rgba(226,232,240,0.84)" }}>{card.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};
