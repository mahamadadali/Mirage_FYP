import { Spinner } from 'flowbite-react';
import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { HiOutlineChatBubbleOvalLeft } from 'react-icons/hi2';
import DashSidebar from '../components/DashSidebar';
import CommentSection from '../components/CommentSection';
import UpvoteButton from '../components/UpvoteButton';
import { IoIosArrowBack } from 'react-icons/io'; 

const PoemPage = () => {
    const { poemSlug } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [poem, setPoem] = useState(null);
    const [likeCount, setLikeCount] = useState(0);
    const [commentCount, setCommentCount] = useState(0);

    // Fetch poem data and initial counts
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
                const poemData = data.poems[0];
                setPoem(poemData);
                setLikeCount(poemData.likes || 0);
                setCommentCount(poemData.commentsCount || 0); // Assuming backend sends comments count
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

    const handleBack = () => {
        navigate(-1); // Navigate back to the previous page
    };

    const toggleLike = async () => {
        try {
            const endpoint = poem?.likedByUser ? '/api/poem/removeLike' : '/api/poem/addLike';
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ poemId: poem._id }),
            });

            if (res.ok) {
                setLikeCount((prev) => (poem.likedByUser ? prev - 1 : prev + 1));
                // Toggle the liked status in the poem data
                setPoem({ ...poem, likedByUser: !poem.likedByUser });
            } else {
                console.error('Failed to toggle like');
            }
        } catch (error) {
            console.error('Error toggling like:', error);
        }
    };

    // Function to update comment count
    const updateCommentCount = (newCount) => {
        setCommentCount(newCount);
    };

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
        <div className="min-h-screen flex flex-col md:flex-row">
            {/* Sidebar */}
            <div className="md:w-56 md:flex-shrink-0">
                <DashSidebar />
            </div>
            
            <div className="flex-1 min-h-screen mt-20 px-4">
            
                      <div className="mb-4">
                              <button
                                onClick={handleBack}
                                className="flex items-center text-[#3D3A4B] text-s"
                              >
                                <IoIosArrowBack className="mr-2" />
                                Back
                              </button>
                            </div>    

            {/* Main Content */}
            <main className="flex-1 flex justify-center items-start bg-gray-50 p-6">
                <div className="w-full max-w-3xl mx-auto rounded-lg shadow-lg bg-white p-6">
                    {/* Poem Title */}
                    <h1
                        className="text-3xl text-center font-serif mb-4 mt-6 capitalize"
                        style={{ color: '#913247', textShadow: '1px 1px 2px rgba(0, 0, 0, 0.2)' }}
                    >
                        {poem?.title?.toUpperCase()}
                    </h1>

                    {/* Metadata */}
                    <div className="flex justify-between text-sm text-gray-600 border-b pb-2 mb-4">
                        <span>
                            {/* Genres */}
                            {poem?.genres && (
                                <div className="text-center mb-4">
                                    <Link to={`/search?genres=${poem.genres}`}>
                                        <button
                                            style={{
                                                backgroundColor: '#F4ACB7',
                                                color: 'white',
                                            }}
                                            className="px-3 py-1 rounded-full text-sm"
                                        >
                                            {poem.genres}
                                        </button>
                                    </Link>
                                </div>
                            )}
                        </span>
                        <span className="text-right">
                            {new Date(poem?.createdAt).toLocaleDateString()}
                            <br />
                            {(poem?.content.length / 1000).toFixed(0)} mins read
                        </span>
                    </div>

                    {/* Poem Content */}
                    <div className="poem-content p-4 bg-gray-100 rounded-lg shadow-sm mb-6">
                        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: poem?.content }} />
                    </div>

                    <div className="flex items-center justify-between mt-4">
  <div className="mr-6">{poem && <UpvoteButton poemId={poem._id} />}</div>
  <div>{poem && <CommentSection poemId={poem._id} updateCommentCount={updateCommentCount} />}</div>

                    </div>
                </div>
            </main>
        </div>
        </div>
    );
};

export default PoemPage;
