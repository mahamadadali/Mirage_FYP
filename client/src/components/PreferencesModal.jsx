import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const genres = [
  { key: "romantic", label: "Romantic" },
  { key: "nature", label: "Nature" },
  { key: "inspirational", label: "Inspirational" },
  { key: "classic", label: "Classic" },
  { key: "modern", label: "Modern" },
  { key: "haiku", label: "Haiku" },
  { key: "narrative", label: "Narrative" },
  { key: "freeverse", label: "Free Verse" },
];

const PreferencesModal = ({ email, onClose }) => {
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleToggle = (genre) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const handleSubmit = async () => {
    if (selectedGenres.length === 0) {
      setError("Please select at least one preference.");
      return;
    }

    try {
      await axios.put("http://localhost:3000/api/user/update-preferences", {
        email,
        preferences: selectedGenres,
      });

      onClose();
      navigate("/log-in");
    } catch (error) {
      console.error("Error updating preferences:", error);
      setError("Failed to update preferences. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div
        className="bg-white p-8 rounded-3xl w-[800px] border-2 max-h-[500px] overflow-y-auto"
        style={{ borderColor: "#F4ACB7" }}
      >
        <h1 className="text-3xl font-bold text-center mb-6" style={{ color: "#9D8189" }}>
          Select Your Preferences
        </h1>

        <div className="grid grid-cols-3 gap-3">
          {genres.map((genre) => (
            <button
              key={genre.key}
              onClick={() => handleToggle(genre.key)}
              className={`p-3 rounded-xl border ${
                selectedGenres.includes(genre.key) ? "text-white" : "text-[#3D3A4B]"
              }`}
              style={{
                backgroundColor: selectedGenres.includes(genre.key) ? "#F4ACB7" : "#ffffff",
                borderColor: "#F4ACB7",
              }}
            >
              {genre.label}
            </button>
          ))}
        </div>

        {error && <p className="text-red-500 mt-3 text-sm">{error}</p>}

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleSubmit}
            className="text-white px-5 py-2 rounded"
            style={{ backgroundColor: "#F4ACB7" }}
          >
            Save & Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreferencesModal;
