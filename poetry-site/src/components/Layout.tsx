import { ReactNode } from "react";
import { useTheme } from "../context/ThemeContext";
import { Link } from "react-router-dom";

export default function Layout({ children }: { children: ReactNode }) {
  const { dark, toggleTheme } = useTheme();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark ? "#0f0f0f" : "#faf6f0",
        color: dark ? "#ffffff" : "#1a1a1a",
        fontFamily: "Georgia, serif",
        transition: "0.5s"
      }}
    >
      {/* TOP NAV */}
      <div
        style={{
          padding: "18px 8%",
          borderBottom: dark
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid #e6c9a8",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "inherit",
            fontSize: "1.2rem"
          }}
        >
          Marco
        </Link>

        <button
          onClick={toggleTheme}
          style={{
            padding: "10px 18px",
            borderRadius: "25px",
            border: dark
              ? "1px solid #444"
              : "1px solid #e6c9a8",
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