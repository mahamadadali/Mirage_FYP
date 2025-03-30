// import React from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { IoIosArrowBack } from 'react-icons/io';

// const GenrePage = () => {
//   const { genreName } = useParams(); // Get genre name from the URL
//   const navigate = useNavigate();

//   const genreData = {
//     romantic: "A dance of hearts in moonlight’s glow, where whispered words of love still flow.",
//     nature: "Nature poetry celebrates the beauty of the natural world.",
//     inspirational: "Inspirational poetry aims to uplift and motivate.",
//     classic: "Classic poetry represents timeless works of art and literature.",
//     modern: "Modern poetry explores contemporary themes and styles.",
//     haiku: "Haiku is a traditional Japanese form of poetry focused on nature and simplicity.",
//     narrative: "Narrative poetry tells a story through verse.",
//     freeverse: "Free verse poetry does not follow a specific rhyme or meter structure.",
//   };

//   const handleBack = () => {
//     navigate(-1); // Navigate back to the previous page
//   };

//   return (
//     <div className="min-h-screen p-8 mt-20"> {/* Added `mt-20` to push content below the header */}
//        {/* Back Button */}
//        <div className="mb-4">
//         <button
//           onClick={handleBack}
//           className="flex items-center text-[#3D3A4B] text-s"
//         >
//           <IoIosArrowBack className="mr-2" /> {/* Icon added */}
//           Back
//         </button>
//       </div>

//       {/* Genre Title and Description */}
//       <h1 className="text-4xl font-bold text-center capitalize" style={{ color: '#9D8189' }}>
//         {genreName} Poetry
//       </h1>
//       <p className="text-lg text-center mt-4">
//         {genreData[genreName] || "Explore this genre of poetry!"}
//       </p>

//       {/* Additional content related to the genre (e.g., poems, images, etc.) */}
//     </div>
//   );
// };

// export default GenrePage;
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from 'react-icons/io';
import axios from 'axios';

const GenrePage = () => {
  const { genreName } = useParams(); // Get genre name from the URL
  const navigate = useNavigate();
  const [genreDescription, setGenreDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGenreData = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/genres/getGenres`);
        const genres = response.data;

        // Find the matching genre by name
        const genre = genres.find(g => g.genre.toLowerCase() === genreName.toLowerCase());

        if (genre) {
          setGenreDescription(genre.description);
        } else {
          setGenreDescription("Explore this genre of poetry!");
        }
      } catch (err) {
        setError("Failed to load genre data.");
      } finally {
        setLoading(false);
      }
    };

    fetchGenreData();
  }, [genreName]);

  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };

  return (
    <div className="min-h-screen p-8 mt-20">
      {/* Back Button */}
      <div className="mb-4">
        <button
          onClick={handleBack}
          className="flex items-center text-[#3D3A4B] text-s"
        >
          <IoIosArrowBack className="mr-2" />
          Back
        </button>
      </div>

      {/* Genre Title and Description */}
      <h1 className="text-4xl font-bold text-center capitalize" style={{ color: '#9D8189' }}>
        {genreName} Poetry
      </h1>

      {loading ? (
        <p className="text-lg text-center mt-4">Loading...</p>
      ) : error ? (
        <p className="text-lg text-center mt-4 text-red-500">{error}</p>
      ) : (
        <p className="text-lg text-center mt-4">{genreDescription}</p>
      )}
    </div>
  );
};

export default GenrePage;
