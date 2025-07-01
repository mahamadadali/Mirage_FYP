import { useState, useEffect } from "react";
import { FaUser } from "react-icons/fa";
import UpvoteButton from "./UpvoteButton";
import { Link } from "react-router-dom";
import DOMPurify from "dompurify";

// Simple cache to avoid repeat fetches
const gradientCache = {};

// Sanitize and extract text from HTML content
const extractText = (html) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = DOMPurify.sanitize(html);
  return tempDiv.textContent || tempDiv.innerText || "";
};

// Fetch gradient from genre via API
const getGradientFromGenre = async (genre) => {
  if (!genre) return "linear-gradient(to right, #fff, #f4acb7)";
  if (gradientCache[genre]) return gradientCache[genre];

  try {
    const res = await fetch(`/api/genres/genres?genre=${genre}`);
    const data = await res.json();
    const gradient = data.gradient || "linear-gradient(to right, #fff, #f4acb7)";
    gradientCache[genre] = gradient;
    return gradient;
  } catch (err) {
    console.error("Error fetching gradient:", err);
    return "linear-gradient(to right, #fff, #f4acb7)";
  }
};

export default function PoemCard({ poem }) {
  console.log("🧾 PoemCard data:", poem);
  const [gradient, setGradient] = useState("");

  useEffect(() => {
    const fetch = async () => {
      const genre = Array.isArray(poem.genres) ? poem.genres[0] : poem.genres;
      const g = await getGradientFromGenre(genre);
      setGradient(g);
    };
    fetch();
  }, [poem.genres]);

  return (
    <div
      className="relative w-full max-w-[500px] rounded-xl p-[2px] shadow-lg"
      style={{
        background: gradient || "linear-gradient(to right, #ff9a9e, #fad0c4)",
        borderRadius: "12px",
      }}
    >
      <div
        className="bg-white rounded-[10px] p-4"
        style={{
          backgroundClip: "padding-box",
          borderRadius: "10px",
          minHeight: "200px",
        }}
      >
        {/* ✅ Writer Info */}
        <div className="flex items-center mb-2">
          <FaUser className="text-gray-600 mr-2" />
          <p className="text-sm text-gray-500 font-medium">
            {poem.writer?.username || "Unknown"}
            {poem.collaborators && poem.collaborators.length > 0 && (
            <>
              {" "}
              <span className="text-gray-400">with</span>{" "}
              {poem.collaborators.join(", ")}
            </>
            )}
          </p>
        </div>

        {/* ✅ Title + Genre */}
        <Link to={`/poem/${poem.slug}`}>
          <h2
            className="text-2xl font-bold mb-1 hover:text-blue-500 transition"
            style={{ color: "#9D8189" }}
          >
            {poem.title}
          </h2>
        </Link>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-gray-600">
            {Array.isArray(poem.genres) ? poem.genres[0] : poem.genres}
          </span>
        </div>

        {/* ✅ Content Preview */}
        <p className="text-gray-700 text-base mb-4">
          {/* {extractText(poem.content).split(" ").slice(0, 20).join(" ")}... */}
          {extractText(poem.content)
            .split(" ")
            .slice(0, 20)
            .reduce((acc, word, idx) => {
                const lineSize = 4; // change to 3, 4, or 5 depending on how wide you want lines
                const lineIndex = Math.floor(idx / lineSize);
                if (!acc[lineIndex]) acc[lineIndex] = [];
                acc[lineIndex].push(word);
                return acc;
            }, [])
            .map((line, i, arr) => (
                <span key={i}>
                  {line.join(" ")}{i === arr.length - 1 ? "…" : ""} <br />
                </span>
              ))
              
            }

        </p>

        {/* ✅ Actions */}
        <div className="flex items-center justify-between">
          <UpvoteButton poemId={poem._id} />
          <Link
            to={`/poem/${poem.slug}`}
            className="px-3 py-1 rounded-lg transition"
            style={{ backgroundColor: "#F4ACB7", color: "white" }}
          >
            {poem.commentCount ?? 0} Comments
          </Link>
        </div>
      </div>
    </div>
  );
}

