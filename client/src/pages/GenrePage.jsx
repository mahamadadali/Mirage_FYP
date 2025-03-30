import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from 'react-icons/io';
import axios from 'axios';
import PoemCard from '../components/PoemCard'; // Import the PoemCard component

const GenrePage = () => {
  const { genreName } = useParams();
  const navigate = useNavigate();
  const [genreDescription, setGenreDescription] = useState('');
  const [poems, setPoems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
        setPoems(response.data);
      } catch (err) {
        setPoems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGenreData();
    fetchPoemsByGenre();
  }, [genreName]);

  const handleBack = () => navigate(-1);

  return (
    <div className="min-h-screen p-8 mt-20">
      <div className="mb-4">
        <button onClick={handleBack} className="flex items-center text-[#3D3A4B] text-s">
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

      <div className="mt-8 flex flex-wrap gap-6 justify-center">
        {poems.length > 0 ? (
          poems.map(poem => <PoemCard key={poem._id} poem={poem} />)
        ) : (
          <p className="text-lg text-center mt-4 text-gray-500">No poems found for this genre.</p>
        )}
      </div>
    </div>
  );
};

export default GenrePage;
