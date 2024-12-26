import { Spinner } from 'flowbite-react';
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CommentSection from '../components/CommentSection';
import UpvoteButton from '../components/UpvoteButton';  // Import UpvoteButton component
import { Button } from 'flowbite-react';

const PoemPage = () => {
    const { poemSlug } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [poem, setPoem] = useState(null);

    console.log('PoemSlug:', poemSlug);  
 
    useEffect(() => {
        const fetchPoem = async () => {
            try {
                setLoading(true);
                const res = await fetch(`/api/poem/getpoems?slug=${poemSlug}`);
                const data = await res.json();
                if (!res.ok) {
                    setError(true);
                    setLoading(false);
                    return;
                }

                setPoem(data.poems[0]);
                console.log('Poem Data:', data.poems[0]);  // Log the poem data
                setLoading(false);
                setError(false);
            } catch (error) {
                setError(true);
                setLoading(false);
                console.error('Error fetching poem:', error);
            }
        };

        fetchPoem();
    }, [poemSlug]);

    if (loading)
        return (
            <div className="flex justify-center items-center min-h-screen">
                <Spinner size="xl" />
            </div>
        );

    if (error)
        return (
            <div className="flex justify-center items-center min-h-screen">
                <p className="text-xl text-red-500">An error occurred. Please try again later.</p>
            </div>
        );

    return (
        <main className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="p-10 w-full max-w-7xl mx-auto  rounded-lg shadow-lg min-h-[80vh]">
                <h1
                    className="text-4xl mt-10 text-center font-serif max-w-2xl mx-auto lg:text-5xl"
                    style={{ color: '#913247', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)' }}
                >
                    {poem && poem.title}
                </h1>

                <Link to={`/search?genres=${poem.genres}`} className="self-center mt-5">
                    <Button color="gray" pill size="sm" style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
                        {poem && poem.genres}
                    </Button>
                </Link>

                <div className="flex justify-between p-3 border-b border-slate-500 mx-auto w-full">
                    <span className="text-gray-700">{poem && new Date(poem.createdAt).toLocaleDateString()}</span>
                    <span className="text-gray-700">{poem && (poem.content.length / 1000).toFixed(0)} mins read</span>
                </div>

                {/* Poem content section */}
                <div className="flex justify-center items-center p-5 w-full poem-content bg-white rounded-lg shadow-md mt-5 max-w-3xl mx-auto">
                    <div className="text-center" dangerouslySetInnerHTML={{ __html: poem && poem.content }} />
                </div>

                {/* Upvote button section */}
                {poem && <UpvoteButton poemId={poem._id} />}  

                {/* Comment section */}
                <div className="mt-10">
                    <CommentSection poemId={poem._id} />
                </div>
                <Link to="/dashboard?tab=poems">
          <Button 
            type="button" 
            style={{ 
              color: 'white', 
              backgroundColor: '#F4ACB7', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              width: '100%' 
            }}
          >
           Back
          </Button>
        </Link>
            </div>
        </main>
    );
};

export default PoemPage;
