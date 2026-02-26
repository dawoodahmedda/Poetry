import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { client } from "../services/sanity";
import { useTheme } from "../context/ThemeContext";
import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";

export default function Poem() {
  const { slug } = useParams<{ slug: string }>();
  const { dark } = useTheme();
  const [poem, setPoem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchPoem = async () => {
      try {
        const data = await client.fetch(
          `*[_type == "poem" && slug.current == $slug][0]`,
          { slug }
        );

        setPoem(data);
      } catch (error) {
        console.error("Error fetching poem:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPoem();
  }, [slug]);

  if (loading) return <p style={{ padding: "3rem" }}>Loading...</p>;
  if (!poem) return <p style={{ padding: "3rem" }}>Poem not found.</p>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        padding: "4rem 5%",
        minHeight: "100vh",
        background: "transparent"
      }}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: "680px",   // narrower = better poetry reading
          margin: "0 auto",
          padding: "50px 40px",
          borderRadius: "20px",
          border: dark
            ? "1px solid rgba(255,255,255,0.1)"
            : "1px solid #e6c9a8",
          background: dark ? "#141414" : "#ffffff",
          boxShadow: dark
            ? "0 10px 30px rgba(255,255,255,0.04)"
            : "0 10px 30px rgba(0,0,0,0.06)"
        }}
      >
        {/* Title */}
        <h1
          style={{
            fontSize: "2.6rem",
            marginBottom: "2.5rem",
            textAlign: "center",
            letterSpacing: "1px"
          }}
        >
          {poem.title}
        </h1>

        {/* Poem Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            fontSize: "1.35rem",
            lineHeight: "2.2",
            letterSpacing: "0.4px",
            whiteSpace: "pre-wrap", // keeps line breaks
            textAlign: "left",      // IMPORTANT (not center)
            wordBreak: "break-word"
          }}
        >
          {poem.content}
        </motion.div>

        {/* Instagram */}
        <div
          style={{
            marginTop: "4rem",
            textAlign: "center"
          }}
        >
          <motion.a
            href="https://www.instagram.com/le_cicatrici_di_marco/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15 }}
            style={{
              fontSize: "2.3rem",
              color: dark ? "#ffffff" : "#c13584"
            }}
          >
            <FaInstagram />
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
}