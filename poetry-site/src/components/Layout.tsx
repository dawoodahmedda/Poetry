import { ReactNode } from "react";
import { useTheme } from "../context/ThemeContext";
import { Link } from "react-router-dom";

export default function Layout({ children }: { children: ReactNode }) {
  const { dark, toggleTheme } = useTheme();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark ? "#0f0f0f" : "#f8f5f0",
        color: dark ? "#fff" : "#000",
        fontFamily: "Georgia, serif"
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          padding: "18px 8%",
          borderBottom: dark
            ? "1px solid rgba(255,255,255,0.1)"
            : "1px solid rgba(0,0,0,0.08)",
          display: "flex",
          justifyContent: "space-between"
        }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          Poetry Collection
        </Link>

        <button
          onClick={toggleTheme}
          style={{
            padding: "10px 18px",
            borderRadius: "25px",
            border: "1px solid #777",
            background: "transparent",
            cursor: "pointer",
            color: "inherit"
          }}
        >
          {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {children}
    </div>
  );
}