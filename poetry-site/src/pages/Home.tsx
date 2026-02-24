import { useEffect, useState } from "react";
import { client } from "../services/sanity";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function Home() {
  const [poems, setPoems] = useState<any[]>([]);
  const { dark } = useTheme();

  useEffect(() => {
    const fetchPoems = async () => {
      const data = await client.fetch(`
        *[_type == "poem"]{
          _id,
          title,
          slug
        }
      `);

      setPoems(data);
    };

    fetchPoems();
  }, []);

  return (
    <div
      style={{
        padding: "5rem 8%",
        background: "transparent"
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          marginBottom: "4rem"
        }}
      >
        Poetry Collection
      </h1>

      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {poems.map((poem, index) => (
          <motion.div
            key={poem._id}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={`/poem/${poem.slug.current}`}
              style={{
                display: "block",
                padding: "22px",
                marginBottom: "18px",
                fontSize: "1.4rem",
                textDecoration: "none",
                color: dark ? "#fff" : "#1a1a1a",
                border: dark
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid #e6c9a8",
                borderRadius: "16px",
                background: dark ? "#111" : "#fff",
                transition: "0.3s"
              }}
            >
              {poem.title}
            </Link>
          </motion.div>
        ))}
      </div>

      <div
        style={{
          marginTop: "6rem",
          textAlign: "center",
          opacity: 0.7
        }}
      >
        <h3>Follow the Poet</h3>
        <p>Instagram: le_cicatrici_di_marco</p>
      </div>
    </div>
  );
}