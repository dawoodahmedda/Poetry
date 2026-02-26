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
        padding: "6rem 8%",
        minHeight: "100vh",
        background: "transparent"
      }}
    >
      <motion.div
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "60px",
          borderRadius: "22px",
          border: dark
            ? "1px solid rgba(255,255,255,0.1)"
            : "1px solid #e6c9a8",
          background: dark ? "#141414" : "#ffffff",
          boxShadow: dark
            ? "0 12px 35px rgba(255,255,255,0.05)"
            : "0 12px 35px rgba(0,0,0,0.08)"
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            textAlign: "center",
            marginBottom: "3rem"
          }}
        >
          {poem.title}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            fontSize: "1.5rem",
            lineHeight: "2",
            whiteSpace: "pre-line",
            textAlign: "center"
          }}
        >
          {poem.content}
        </motion.p>

        <div style={{ marginTop: "4rem", textAlign: "center" }}>
          <motion.a
            href="https://www.instagram.com/le_cicatrici_di_marco/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15 }}
            style={{
              fontSize: "2.5rem",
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