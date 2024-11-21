import { Link } from 'react-router-dom';

const PoetryGenres = () => {
  const genres = [
    { name: 'Romantic', path: 'romantic' },
    { name: 'Nature', path: 'nature' },
    { name: 'Inspirational', path: 'inspirational' },
    { name: 'Classic', path: 'classic' },
    { name: 'Modern', path: 'modern' },
    { name: 'Haiku', path: 'haiku' },
    { name: 'Narrative', path: 'narrative' },
    { name: 'Free Verse', path: 'freeverse' },
  ];

  return (
    <div
      className="mt-16 w-full max-w-4xl p-6 rounded-lg shadow-lg"
      style={{ backgroundColor: '#FFCAD4' }}
    >
      <h2 className="text-3xl font-bold text-center mb-6">Poetry Genres</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {genres.map((genre) => (
          <Link
            to={`/genre/${genre.path}`}
            key={genre.name}
            className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded-lg shadow-md hover:shadow-xl transition duration-300"
          >
            <h3 className="text-xl font-semibold text-center">{genre.name}</h3>
            <p className="text-center text-gray-600 mt-2">Explore {genre.name} poetry</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PoetryGenres;
