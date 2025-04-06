import { FaUser } from "react-icons/fa";
import UpvoteButton from "./UpvoteButton";
import { Link } from "react-router-dom";

import DOMPurify from "dompurify";

const getBackgroundGradient = (genres) => {
    console.log("genre for gradient is:" + genres);
    const gradients = {
        "Romantic": "linear-gradient(to bottom, white,rgb(250, 229, 134))",
        "Horror": "linear-gradient(to bottom, white, #3B3B3B)",
        "Fantasy": "linear-gradient(to bottom, white, #A78BFA)",
        "Classic": "linear-gradient(to bottom, white,rgb(156, 200, 255))",
        "Nature": "linear-gradient(to bottom, white, #34D399)",
        "Haiku": "linear-gradient(to bottom, white,rgb(220, 175, 252))",
    };
    return gradients[genres] || "linear-gradient(to bottom, white, rgb(241, 172, 200))"; // Default
};

const extractText = (html) => {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = DOMPurify.sanitize(html);
    return tempDiv.textContent || tempDiv.innerText || "";
};

export default function PoemCard({ poem }) {
    return (
        <div className="relative w-full max-w-[500px] p-4 rounded-xl shadow-lg transition-all duration-300"
        style={{
            background: "white",
            boxShadow: "5px 5px 20px rgba(0, 0, 0, 0.1), -5px -5px 20px rgba(255, 255, 255, 0.5)",
            marginBottom: "0px",
            fontFamily: "Lora",
            borderRadius: "5px",  // Ensures rounded edges
            padding: "12px",
            position: "relative",
            minHeight: `${Math.min(250, poem.content.length / 2)}px`, // Dynamic height
            border: "4px solid transparent",
            borderImage: `${getBackgroundGradient(poem.genres)} 1`,
            WebkitMaskImage: "radial-gradient(circle, rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 100%)",
            maskImage: "radial-gradient(circle, rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 100%)"
            }}
        >
            
            {/* User Details */}
            <div className="flex items-center mb-2">
                <FaUser className="text-gray-600 mr-2" />
                <p className="text-sm text-gray-500 font-medium">{poem.writer?.username || "Unknown"}</p>
            </div>

            {/* Poem Title and Genre */}
            <Link to={`/poem/${poem.slug}`}>
                <h2 className="text-2xl font-bold mb-1 hover:text-blue-500 transition"
                    style={{ color: "#9D8189" }}>
                    {poem.title}
                </h2>
            </Link>
            <p className="text-xs text-gray-600 mb-2">{poem.genres}</p>

            {/* Poem Content Preview */}
            <p className="text-gray-700 text-base mb-4">
                {extractText(poem.content).split(" ").slice(0, 20).join(" ")}...
            </p>

            {/* Upvote and Comments Section */}
            <div className="flex items-center justify-between">
                <UpvoteButton poemId={poem._id} />
                <Link to={`/poem/${poem.slug}`}
                    className="px-3 py-1 rounded-lg transition"
                    style={{ backgroundColor: "#F4ACB7", color: "white" }}>
                    {poem.commentCount} Comments
                </Link>
            </div>
        </div>
    );
}