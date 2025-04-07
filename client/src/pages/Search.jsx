import { Button, Select, TextInput } from 'flowbite-react'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from 'react-icons/io'; 


const Search = () => {

    const [sidebarData, setSidebarData] = useState({
        searchTerm: '',
        sort: 'desc',
        genres: 'uncategorized',
    });



    const [poems, setPoems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showMore, setShowMore] = useState(false);


    const location = useLocation();

    const navigate = useNavigate();

 

    useEffect(() => {
        const urlParams = new URLSearchParams(location.search);
        const searchTermFromUrl = urlParams.get('searchTerm');
        const sortFromUrl = urlParams.get('sort');
        const genresFromUrl = urlParams.get('genres');
        if (searchTermFromUrl || sortFromUrl || genresFromUrl) {
            setSidebarData({
                ...sidebarData,
                searchTerm: searchTermFromUrl,
                sort: sortFromUrl,
                genres: genresFromUrl,
            });
        }

        const fetchPoems = async () => {
            setLoading(true);
            const searchQuery = urlParams.toString();
            const res = await fetch(`/api/poem/getpoems?${searchQuery}`);

            if (!res.ok) {
                setLoading(false);
                return;
            }

            if (res.ok) {
                const data = await res.json();
                setPoems(data.poems);
                setLoading(false);
                if (data.poems.length === 9) {
                    setShowMore(true);
                } else {
                    setShowMore(false);
                }
            }
        };

        fetchPoems();

    }, [location.search]);


    const handleChange = (e) => {
        if (e.target.id === 'searchTerm') {
            setSidebarData({ ...sidebarData, searchTerm: e.target.value });
        }
        if (e.target.id === 'sort') {
            const order = e.target.value || 'desc';
            setSidebarData({ ...sidebarData, sort: order });
        }
        if (e.target.id === 'genres') {
            const genres = e.target.value || 'genres';
            setSidebarData({ ...sidebarData, genres });
        }
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        const urlParams = new URLSearchParams(location.search);
        urlParams.set('searchTerm', sidebarData.searchTerm);
        urlParams.set('sort', sidebarData.sort);
        urlParams.set('genres', sidebarData.genres);
        const searchQuery = urlParams.toString();
        navigate(`/search?${searchQuery}`);   
    };


    const handleShowMore = async () => {
        const numberOfPoems = poems.length;
        const startIndex = numberOfPoems;
        const urlParams = new URLSearchParams(location.search);
        urlParams.set('startIndex', startIndex);
        const searchQuery = urlParams.toString();
        const res = await fetch(`/api/poem/getpoems?${searchQuery}`);
        if (!res.ok) {
            return;
        }    
        if (res.ok) {
            const data = await res.json();
            setPoems([...poems, ...data.poems]);
            if (data.poems.length === 9) {
                setShowMore(true);
            } else {
                setShowMore(false);
            }
        }
    };
    const handleBack = () => {
        navigate(-1); // Navigate back to the previous page
    };

    return (
        <div className='flex flex-col md:flex-row'>
            <div className="mb-4">
                                          <button
                                            onClick={handleBack}
                                            className="flex items-center text-[#3D3A4B] text-s"
                                          >
                                            <IoIosArrowBack className="mr-2" />
                                            Back
                                          </button>
                                        </div>  
            <div className = 'p-7 border-b md:border-r md:min-h-screen border-gray-500'>
                <form className='flex flex-col gap-8' onSubmit={handleSubmit}>
                    <div className='flex items-center gap-2'>
                        <label className="text-center text-xl my-7 font-bold" style={{ color: '#9D8189' }}>
                            search Term:
                            </label> 
                            <TextInput 
                            placeholder='Search...'
                            id='searchTerm'
                            type='text'
                            value={sidebarData.searchTerm}
                            onChange={handleChange}
                             />
                             </div>
                             <div className='flex items-center gap-2'>
                                <label className="text-center text-xl font-bold" style={{ color: '#9D8189' }}>Sort:</label>
                                <Select onChange={handleChange} value={sidebarData.sort} id='sort'>
                                    <option value='desc'>Latest</option>
                                    <option value='asc'>Oldest</option>
                                </Select>
                           </div>
                           <div className='flex items-center gap-2'>
                            <label className="text-center text-xl font-bold" style={{ color: '#9D8189' }}>Genres:</label>
                            <Select
                            onChange={handleChange}
                            value={sidebarData.genres}
                            id='genres'
                            >
                                <option value='uncategorized'>Uncategorized</option>
                                <option value='Romantic'>Romantic</option>
                                <option value='Nature'>Nature</option>
                                <option value='Inspirational'>Inspirational</option>
                                <option value='classic'>Classic</option>
                                <option value='Modern'>Modern</option>
                                <option value='Haiku'>Haiku</option>
                                <option value='Narrative'>Narrative</option>
                                <option value='Free verse'>Free Verse</option>
                                 </Select>
                                  </div>
                               <Button type='submit' 
                               style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
                                Apply Filters
                                </Button>   
                           </form>
                             </div>
                             <div className='w-full'>
                                <h1 className="text-center text-3xl my-7 font-bold" style={{ color: '#9D8189' }}>
                                    Poems results:
                                    </h1>
                              <div className='p-7 flex flex-wrap gap-4'>
                                {!loading && poems.length === 0 && (
                                    <p>No poems found</p>
                                )}
                                {loading && <p className='text-xl text-gray-500'>Loading...</p>}
                                {!loading && poems && poems.map((poem) => (
  <div key={poem.id} className="border p-4 rounded-xl shadow-md mb-4 bg-white">
    <h2 className="text-2xl font-semibold text-gray-800">{poem.title}</h2>
    <p className="text-sm text-gray-500 mb-2">by {poem.author}</p>
    <div
      className="text-gray-700"
      dangerouslySetInnerHTML={{ __html: poem.content }}
    />
  </div>
))}
                                {showMore && (
                                    <button
                                    onClick={handleShowMore}
                                    className='text-teal-500 text-lg hover:underline p-7 w-full'>
                                        Show More
                                    </button>
                                )}
                                </div>      

                             </div>
          
        </div>
    )
}

export default Search
