import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setToken("");

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      setToken(data.token);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#020617",
        padding: "16px",
        color: "#e5e7eb",
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background:
            "radial-gradient(circle at 0 0, rgba(56,189,248,0.18), transparent 55%), radial-gradient(circle at 100% 100%, rgba(129,140,248,0.2), transparent 55%), #020617",
          borderRadius: "22px",
          padding: "26px 22px 22px",
          boxShadow: "0 24px 60px rgba(15,23,42,0.9)",
          border: "1px solid rgba(148,163,184,0.35)",
        }}
      >
        <h1 style={{ fontSize: "22px", fontWeight: 600, marginBottom: "4px" }}>
          Login with JWT
        </h1>
        <p style={{ fontSize: "13px", color: "#cbd5f5", marginBottom: "18px" }}>
          Enter your credentials. On successful login, the server returns a JSON
          Web Token.
        </p>

        <form onSubmit={handleLogin}>
          <label
            style={{
              display: "block",
              fontSize: "13px",
              marginBottom: "6px",
            }}
          >
            Email
          </label>
          <input
            type="email"
            placeholder="user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "10px",
              border: "1px solid rgba(148,163,184,0.6)",
              outline: "none",
              fontSize: "14px",
              marginBottom: "12px",
              backgroundColor: "rgba(15,23,42,0.9)",
              color: "#e5e7eb",
            }}
          />

          <label
            style={{
              display: "block",
              fontSize: "13px",
              marginBottom: "6px",
            }}
          >
            Password
          </label>
          <input
            type="password"
            placeholder="password123"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "10px",
              border: "1px solid rgba(148,163,184,0.6)",
              outline: "none",
              fontSize: "14px",
              marginBottom: "16px",
              backgroundColor: "rgba(15,23,42,0.9)",
              color: "#e5e7eb",
            }}
          />

          <button
            type="submit"
            disabled={loading || !email || !password}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "999px",
              border: "none",
              fontSize: "14px",
              fontWeight: 600,
              cursor:
                loading || !email || !password ? "not-allowed" : "pointer",
              background:
                "linear-gradient(90deg, #22c1c3 0%, #6366f1 50%, #a855f7 100%)",
              color: "white",
              opacity: loading || !email || !password ? 0.7 : 1,
              boxShadow: "0 10px 30px rgba(56,189,248,0.5)",
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {error && (
          <p
            style={{
              marginTop: "10px",
              fontSize: "13px",
              color: "#fecaca",
            }}
          >
            ⚠ {error}
          </p>
        )}

        {token && (
          <div
            style={{
              marginTop: "18px",
              fontSize: "12px",
              backgroundColor: "rgba(15,23,42,0.95)",
              borderRadius: "10px",
              padding: "10px 12px",
              border: "1px solid rgba(148,163,184,0.5)",
              wordBreak: "break-all",
            }}
          >
            <div
              style={{
                fontWeight: 600,
                marginBottom: "6px",
                color: "#a5b4fc",
              }}
            >
              JWT Token (after login):
            </div>
            <code>{token}</code>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
