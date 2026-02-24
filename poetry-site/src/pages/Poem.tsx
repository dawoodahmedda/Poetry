import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { client } from "../services/sanity";
import { useTheme } from "../context/ThemeContext";

export default function Poem() {
  const { slug } = useParams();
  const { dark } = useTheme();

  const [poem, setPoem] = useState<any>(null);

  useEffect(() => {
    const fetchPoem = async () => {
      const data = await client.fetch(`
        *[_type == "poem" && slug.current == "${slug}"][0]
      `);

      setPoem(data);
    };

    fetchPoem();
  }, [slug]);

  if (!poem) return <p style={{ padding: "3rem" }}>Loading...</p>;

  return (
    <div
      style={{
        padding: "6rem 8%",
        background: "transparent"
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "50px",
          borderRadius: "18px",
          border: dark
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid #e6c9a8",
          background: dark ? "#111" : "#fff"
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

        <p
          style={{
            fontSize: "1.4rem",
            lineHeight: "1.9",
            whiteSpace: "pre-line",
            textAlign: "center"
          }}
        >
          {poem.content}
        </p>
      </div>
    </div>
  );
}