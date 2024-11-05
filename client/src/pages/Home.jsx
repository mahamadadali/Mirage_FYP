import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Label, TextInput } from 'flowbite-react';


const Home = () => {
  return (
    <div className="min-h-screen mt-20"> 
      <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
      <div className="relative bg-white rounded-lg shadow-lg max-w-3xl w-full overflow-hidden">
  <img 
    src="./images/MAIN.jpg" 
    alt="Inspiring Poetry" 
    className="w-full h-96 object-cover" 
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent flex flex-col justify-center items-center p-8">
    <h1 className="font-bold text-5xl text-white text-center mb-4 drop-shadow-lg">
      POETRY IN YOUR POCKET
    </h1>
    <p className="text-lg text-white text-center mb-6 drop-shadow-lg">
      In a world often filled with noise and distraction, there exists a sanctuary where the soul can find solace and expression. This sanctuary is the garden of verses, a place where thoughts blossom like flowers and emotions intertwine like vines.
    </p>
    <button className=" text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-pink-500 transition duration-300"
    style = {{backgroundColor:"#913247" }}>
      Explore Poems
    </button>
  </div>
  
</div>

   {/* Login Form Section */}
<div className="flex-1 mt-8">
  <div className="flex flex-col items-center mb-4">
    <h2 className="text-3xl font-semibold mb-2" style={{ color: "#913247", fontWeight: "bold" }}>
      Welcome to Poetry Mirage
    </h2>
    <p className="text-lg text-center" style={{ color: "#6B7280" }}>
      Immerse yourself in a world of poetic expression and creativity. Log in to explore the beauty of words.
    </p>
  </div>

  <div className="rounded-lg p-8 mx-auto w-full max-w-lg shadow-xl" style={{ background: '#F9F9F9', border: '5px solid #A94064', borderRadius: '15px' }}>
    <h2 className="text-3xl font-semibold mb-6 text-center" style={{ color: "#913247", fontWeight: "bold" }}>Login</h2>
    
    <form className="flex flex-col gap-6">
      <div className="flex flex-col items-center">
        <Label value="Username" className="text-lg" />
        <TextInput
          type="text"
          placeholder="Enter your username"
          id="username"
          className="w-full max-w-xs text-center border-2 border-gray-300 rounded-lg p-3 transition duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          style={{ fontSize: '1.1rem' }}
        />
      </div>

      <div className="flex flex-col items-center">
        <Label value="Password" className="text-lg" />
        <TextInput
          type="password"
          placeholder="Enter your password"
          id="password"
          className="w-full max-w-xs text-center border-2 border-gray-300 rounded-lg p-3 transition duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          style={{ fontSize: '1.1rem' }}
        />
      </div>

      <Button
        className="flex justify-center items-center text-white transition duration-300 mx-auto w-32 mt-4 hover:bg-purple-700"
        style={{ backgroundColor: '#913247', borderRadius: '20px', fontSize: '1.1rem' }}
        type="submit"
      >
        Submit
      </Button>
    </form>

    {/* Additional Links */}
    <div className="mt-4 text-center">
      <Link to="/forgot-password" className="hover:underline text-purple-600">
        Forgot Password?
      </Link>
    </div>
    <div className="mt-2 text-center">
      <span className="text-sm" style={{ color: "black", fontWeight: "bold" }}>Don't have an account? </span>
      <Link to="/sign-up" className="text-purple-600 hover:underline" style={{ fontWeight: "bold" }}>
        Sign Up
      </Link>
    </div>
  </div>
</div>

{/* Profile Mockups Section */}
<div className="flex-1 mt-16 p-8 bg-gradient-to-r from-[#E4CDA8] to-[#F9F9F9] rounded-lg shadow-x1" style={{ position: 'relative' }}>
  {/* Decorative Overlay */}
  <div className="absolute inset-0 bg-[url('./images/decorative-pattern.png')] opacity-10"></div>

  <h2 className="text-4xl font-bold mb-4 text-center" style={{ color: "#913247" }}>Meet Our Inspiring Poets</h2>
  <p className="text-lg mb-8 text-center" style={{ color: "white", fontWeight: "bold" }}>
    Poetry is the rhythm of the soul, and our poets are the maestros who weave magic with words.
  </p>
  
  <div className="flex justify-center flex-wrap gap-10">
    {/* Profile Mockup 1 */}
    <div className="w-64 h-auto bg-white rounded-lg p-4 shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl border-4 border-[#A94064] relative">
      <img
        src="./images/poet1.jpg"
        alt="Poet 1"
        className="w-full h-40 rounded-lg object-cover"
      />
      <div className="border-t-2 border-pink-300 mt-2 pt-2">
        <h3 className="text-lg font-semibold" style={{ color: "#913247" }}>Poet 1</h3>
        <p className="text-sm text-gray-800 italic">"Words are my solace, poetry is my passion."</p>
      </div>
      <div className="absolute top-2 right-2">
        <span className="bg-[#913247] text-white text-xs px-2 py-1 rounded-full">Featured</span>
      </div>
    </div>

    {/* Profile Mockup 2 */}
    <div className="w-64 h-auto bg-white rounded-lg p-4 shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl border-4 border-[#A94064] relative">
      <img
        src="./images/poet3.jpg"
        alt="Poet 2"
        className="w-full h-40 rounded-lg object-cover"
      />
      <div className="border-t-2 border-pink-300 mt-2 pt-2">
        <h3 className="text-lg font-semibold" style={{ color: "#913247" }}>Poet 2</h3>
        <p className="text-sm text-gray-800 italic">"Poetry is the language of the heart."</p>
      </div>
      <div className="absolute top-2 right-2">
        <span className="bg-[#913247] text-white text-xs px-2 py-1 rounded-full">Featured</span>
      </div>
    </div>

    {/* Profile Mockup 3 */}
    <div className="w-64 h-auto bg-white rounded-lg p-4 shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl border-4 border-[#A94064] relative">
      <img
        src="./images/poet2.jpg"
        alt="Poet 3"
        className="w-full h-40 rounded-lg object-cover"
      />
      <div className="border-t-2 border-pink-300 mt-2 pt-2">
        <h3 className="text-lg font-semibold" style={{ color: "#913247" }}>Poet 3</h3>
        <p className="text-sm text-gray-800 italic">"In poetry, I find my inner peace."</p>
      </div>
      <div className="absolute top-2 right-2">
        <span className="bg-[#913247] text-white text-xs px-2 py-1 rounded-full">Featured</span>
      </div>
    </div>

    {/* Profile Mockup 4 */}
    <div className="w-64 h-auto bg-white rounded-lg p-4 shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl border-4 border-[#A94064] relative">
      <img
        src="./images/poet4.jpg"
        alt="Poet 4"
        className="w-full h-40 rounded-lg object-cover"
      />
      <div className=" border-t-2 border-pink-300 mt-2 pt-2">
        <h3 className="text-lg font-semibold" style={{ color: "#913247" }}>Poet 4</h3>
        <p className="text-sm text-gray-800 italic">"Poetry is my way of expressing the inexpressible."</p>
      </div>
      <div className="absolute top-2 right-2">
        <span className="bg-[#913247] text-white text-xs px-2 py-1 rounded-full">Featured</span>
      </div>
    </div>
  </div>
</div>

        {/* Large Image Section */}
        <div className="flex justify-center mt-20">
          <div className="relative rounded-lg overflow-hidden w-full max-w-5xl h-96">
            <img
              src="./images/exploree.png"
              alt="Explore"
              className="w-full h-full object-cover rounded-lg "
            />
            <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 rounded-lg"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
              <h2 className="text-4xl font-bold text-white">Explore</h2>
              <p className="text-lg text-white">Discover the world of poetry, where words come alive and emotions unfold.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-b-2 p-3 flex items-center justify-between"></div>
    </div>
  );
}

export default Home;