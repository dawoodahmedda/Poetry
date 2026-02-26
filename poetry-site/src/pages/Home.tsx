import { useEffect, useState } from "react";
import { client } from "../services/sanity";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { FaInstagram } from "react-icons/fa";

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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={{
        padding: "5rem 8%",
        minHeight: "100vh",
        background: "transparent"
      }}
    >
      {/* Title */}
      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: "3.2rem",
          marginBottom: "4rem",
          textAlign: "center",
          letterSpacing: "1px"
        }}
      >
        Le Mie Poesie
      </motion.h1>

      {/* Poems */}
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {poems.map((poem, index) => (
          <motion.div
            key={poem._id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
              scale: 1.02
            }}
          >
            <Link
              to={`/poem/${poem.slug.current}`}
              style={{
                display: "block",
                padding: "24px",
                marginBottom: "20px",
                fontSize: "1.5rem",
                textDecoration: "none",
                color: dark ? "#fff" : "#1a1a1a",
                border: dark
                  ? "1px solid rgba(255,255,255,0.1)"
                  : "1px solid #e6c9a8",
                borderRadius: "18px",
                background: dark ? "#141414" : "#ffffff",
                transition: "all 0.3s ease",
                boxShadow: dark
                  ? "0 8px 20px rgba(255,255,255,0.04)"
                  : "0 8px 20px rgba(0,0,0,0.06)"
              }}
            >
              {poem.title}
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Instagram */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={{
          marginTop: "6rem",
          textAlign: "center"
        }}
      >
        <h3 style={{ marginBottom: "1rem" }}>Follow the Poet</h3>

        <motion.a
          href="https://www.instagram.com/le_cicatrici_di_marco/"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.15 }}
          style={{
            display: "inline-block",
            fontSize: "2.8rem",
            color: dark ? "#ffffff" : "#c13584",
            transition: "0.3s"
          }}
        >
          <FaInstagram />
        </motion.a>
      </motion.div>
    </motion.div>
  );
}