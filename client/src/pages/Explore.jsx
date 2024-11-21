import React from 'react';
import { Link } from 'react-router-dom';

const Explore = () => {
  return (
    <div className="min-h-screen mt-20">
      <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
        <div className="relative bg-white rounded-lg shadow-lg max-w-3xl w-full overflow-hidden">
          <img
            src="/images/Main2.jpg" // Fixed relative path to be consistent with public folder
            alt="Inspiring Poetry"
            className="w-full h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent flex flex-col justify-center items-center p-8">
            <h1 className="font-bold text-5xl text-white text-center mb-4 drop-shadow-lg">
              UNLOCK THE POWER OF WORDS
            </h1>
            <p className="text-lg text-white text-center mb-6 drop-shadow-lg">
              Dive into a world where every word paints a picture and every verse tells a story. Discover the beauty of language and let your imagination soar as you explore the depths of human emotion through poetry.
            </p>
          </div>
        </div>

        {/* Categories Section */}
        <div className="mt-16 w-full max-w-4xl p-6 rounded-lg shadow-lg" style={{ backgroundColor: '#FFCAD4' }}>
          <h2 className="text-3xl font-bold text-center mb-6">Poetry Genres</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Romantic', path: '/romantic' },
              { name: 'Nature', path: '/nature' },
              { name: 'Inspirational', path: '/inspirational' },
              { name: 'Classic', path: '/classic' },
              { name: 'Modern', path: '/modern' },
              { name: 'Haiku', path: '/haiku' },
              { name: 'Narrative', path: '/narrative' },
              { name: 'Free Verse', path: '/freeverse' },
            ].map((genre) => (
              <Link
                to={genre.path}
                key={genre.name}
                className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded-lg shadow-md hover:shadow-xl transition duration-300"
              >
                <h3 className="text-xl font-semibold text-center">{genre.name}</h3>
                <p className="text-center text-gray-600 mt-2">Explore {genre.name} poetry</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Profile Mockups Section */}
        <div className="flex-1 mt-16 p-8 bg-gradient-to-r from-[#FFCAD4] to-[#F9F9F9] rounded-lg shadow-xl relative">
          <div className="absolute inset-0 bg-[url('/images/decorative-pattern.png')] opacity-10"></div>

          <h2 className="text-4xl font-bold mb-4 text-center" style={{ color: "#913247" }}>Meet Our Inspiring Poets</h2>
          <p className="text-lg mb-8 text-center" style={{ color: "white", fontWeight: "bold" }}>
            Poetry is the rhythm of the soul, and our poets are the maestros who weave magic with words.
          </p>

          <div className="flex justify-center flex-wrap gap-10">
            {[1, 2, 3, 4].map((index) => (
              <div
                key={index}
                className="w-64 h-auto bg-white rounded-lg p-4 shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl border-4 border-[#A94064] relative"
              >
                <img
                  src={`/images/poet${index}.jpg`} // Ensure the path is correct
                  alt={`Poet ${index}`}
                  className="w-full h-40 rounded-lg object-cover"
                />
                <div className="border-t-2 border-pink-300 mt-2 pt-2">
                  <h3 className="text-lg font-semibold" style={{ color: "#913247" }}>Poet {index}</h3>
                  <p className="text-sm text-gray-800 italic">"Poetry is my way of expressing the inexpressible."</p>
                </div>
                <div className="absolute top-2 right-2">
                  <span className="bg-[#913247] text-white text-xs px-2 py-1 rounded-full">Featured</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Explore;
