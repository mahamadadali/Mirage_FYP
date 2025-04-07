// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { IoIosArrowBack } from 'react-icons/io';
// import axios from 'axios';
// import PoemCard from '../components/PoemCard'; // Import the PoemCard component

// const GenrePage = () => {
//   const { genreName } = useParams();
//   const navigate = useNavigate();
//   const [genreDescription, setGenreDescription] = useState('');
//   const [poems, setPoems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchGenreData = async () => {
//       try {
//         const response = await axios.get(`http://localhost:3000/api/genres/getGenres`);
//         const genres = response.data;
//         const genre = genres.find(g => g.genre.toLowerCase() === genreName.toLowerCase());

//         setGenreDescription(genre ? genre.description : "Explore this genre of poetry!");
//       } catch (err) {
//         setError("Failed to load genre data.");
//       }
//     };

//     const fetchPoemsByGenre = async () => {
//       try {
//         const response = await axios.get(`http://localhost:3000/api/poem/genre/${genreName}`);
//         setPoems(response.data);
//       } catch (err) {
//         setPoems([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGenreData();
//     fetchPoemsByGenre();
//   }, [genreName]);

//   const handleBack = () => navigate(-1);

//   return (
//     <div className="min-h-screen p-8 mt-20">
//       <div className="mb-4">
//         <button onClick={handleBack} className="flex items-center text-[#3D3A4B] text-s">
//           <IoIosArrowBack className="mr-2" />
//           Back
//         </button>
//       </div>

//       <h1 className="text-4xl font-bold text-center capitalize" style={{ color: '#9D8189' }}>
//         {genreName} Poetry
//       </h1>

//       {loading ? (
//         <p className="text-lg text-center mt-4">Loading...</p>
//       ) : error ? (
//         <p className="text-lg text-center mt-4 text-red-500">{error}</p>
//       ) : (
//         <p className="text-lg text-center mt-4">{genreDescription}</p>
//       )}

//       <div className="mt-8 flex flex-wrap gap-6 justify-center">
//         {poems.length > 0 ? (
//           poems.map(poem => <PoemCard key={poem._id} poem={poem} />)
//         ) : (
//           <p className="text-lg text-center mt-4 text-gray-500">No poems found for this genre.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default GenrePage;
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from 'react-icons/io';
import axios from 'axios';
import PoemCard from '../components/PoemCard';

const GenrePage = () => {
  const { genreName } = useParams();
  const navigate = useNavigate();
  const [genreDescription, setGenreDescription] = useState('');
  const [poems, setPoems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortOption, setSortOption] = useState('newest'); // Default sorting option

  useEffect(() => {
    const fetchGenreData = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/genres/getGenres`);
        const genres = response.data;
        const genre = genres.find(g => g.genre.toLowerCase() === genreName.toLowerCase());
        setGenreDescription(genre ? genre.description : "Explore this genre of poetry!");
      } catch (err) {
        setError("Failed to load genre data.");
      }
    };

    const fetchPoemsByGenre = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/poem/genre/${genreName}`);
        // const fetchedPoems = response.data;

        const fetchedPoems = await Promise.all(
          response.data.map(async (poem) => {
            try {
              // Fetch comment count
              const commentsRes = await axios.get(`http://localhost:3000/api/comment/getPoemComments/${poem._id}`);
              const commentCount = commentsRes.data.length || 0;
              
              const upvoteRes = await axios.get(`http://localhost:3000/api/upvote/count/${poem._id}`);
              const upvoteCount = upvoteRes.data.upvoteCount || 0;

              return { ...poem, commentCount, upvotes: upvoteCount };
            } catch (err) {
              console.error("Error fetching comment count for poem:", poem._id, err);
              return { ...poem, commentCount: 0, upvotes: 0 };
            }
          })
        );
        
        setPoems(fetchedPoems);
        

        console.log("Fetched Poems:", fetchedPoems); // Debugging

        setPoems(fetchedPoems);
      } catch (err) {
        setPoems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGenreData();
    fetchPoemsByGenre();
  }, [genreName]);

  // Sorting logic
  const sortedPoems = [...poems].sort((a, b) => {
    console.log("upvotes: "+ a.upvotes);
    const upvotesA = parseInt(a.upvotes || 0, 10); // Ensure it's a number
    const upvotesB = parseInt(b.upvotes || 0, 10);
    const commentsA = parseInt(a.commentCount || 0, 10);
    const commentsB = parseInt(b.commentCount || 0, 10);

    switch (sortOption) {
      case 'newest': return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest': return new Date(a.createdAt) - new Date(b.createdAt);
      case 'mostUpvoted': return upvotesB - upvotesA;
      case 'leastUpvoted': return upvotesA - upvotesB;
      case 'mostCommented': return commentsB - commentsA;
      case 'leastCommented': return commentsA - commentsB;
      default: return 0;
    }
  });

  return (
    <div className="min-h-screen p-8 mt-20">
      <div className="mb-4">
        <button onClick={() => navigate(-1)} className="flex items-center text-[#3D3A4B] text-s">
          <IoIosArrowBack className="mr-2" />
          Back
        </button>
      </div>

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

      {/* Sorting Dropdown */}
      <div className="flex justify-center mt-4">
        <select 
          value={sortOption} 
          onChange={(e) => setSortOption(e.target.value)} 
          className="border px-4 py-2 rounded-lg shadow-sm"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="mostUpvoted">Most Upvoted</option>
          <option value="leastUpvoted">Least Upvoted</option>
          <option value="mostCommented">Most Commented</option>
          <option value="leastCommented">Least Commented</option>
        </select>
      </div>

      {/* Poems List */}
      <div className="mt-8 flex flex-wrap gap-6 justify-center">
        {sortedPoems.length > 0 ? (
          sortedPoems.map(poem => <PoemCard key={poem._id} poem={poem} />)
        ) : (
          <p className="text-lg text-center mt-4 text-gray-500">No poems found for this genre.</p>
        )}
      </div>
    </div>
  );
};

export default GenrePage;
