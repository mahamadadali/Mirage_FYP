import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { Button } from 'flowbite-react'; // Assuming you're using Flowbite for buttons
import UpvoteButton from '../components/UpvoteButton';

export default function DashboardUserComp() {
    const [poems, setPoems] = useState([]);

    useEffect(() => {
        const fetchPoems = async () => {
            try {
                const res = await fetch(`/api/poem/getpoems`);
                const data = await res.json();

                // Fetch user, upvote count, and comment count for each poem
                const updatedPoems = await Promise.all(
                    data.poems.map(async (poem) => {
                        // Fetch upvote count
                        const upvoteRes = await fetch(`/api/upvote/count/${poem._id}`);
                        const upvoteData = await upvoteRes.json();
                        
                        // Fetch user details (username)
                        const userRes = await fetch(`/api/user/${poem.userId}`);  
                        const userData = await userRes.json();
                        
                        // Fetch comments count for this poem
                        const commentsRes = await fetch(`/api/comment/getPoemComments/${poem._id}`);
                        const commentsData = await commentsRes.json();

                        // Fetch if the current user has already upvoted this poem
                        const upvoteStatusRes = await fetch(`/api/upvote/check/${poem._id}`, {
                            headers: {
                                Authorization: `Bearer ${localStorage.getItem('token')}`,
                            },
                        });
                        const upvoteStatusData = await upvoteStatusRes.json();

                        return {
                            ...poem,
                            upvoteCount: upvoteData.upvoteCount || 0,
                            username: userData.username || "Unknown", 
                            commentCount: commentsData.length || 0,
                            hasUpvoted: upvoteStatusData.hasUpvoted || false,  // Ensure this is properly fetched
                        };
                    })
                );

                setPoems(updatedPoems);
            } catch (error) {
                console.error("Error fetching poems:", error);
            }
        };

        fetchPoems();
    }, []);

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


    return (
        <div className="p-4">
            <h1 className="text-4xl font-bold text-center dark:text-white mb-8"
            style={{ color: '#9D8189' }}>Poem Stream</h1>
          
            <div className="space-y-6">
                {poems.map((poem) => (
                    <div
                        key={poem._id}
                        className="border rounded-lg p-6 shadow-md bg-white"
                    >
                        {/* User Details */}
                        <div className="flex items-center mb-4">
                            <FaUser className="text-gray-600 mr-2" />
                            <p className="text-sm text-gray-500 font-medium">
                                {poem.username}
                            </p>
                        </div>

                        {/* Poem Title and Genre */}
                        <Link to={`/poem/${poem.slug}`}>
                            <h2 className="text-3xl font-bold mb-2 hover:text-blue-500 transition"
                               style={{ color: '#9D8189' }}>        
                        {poem.title}
                            </h2>
                        </Link>
                        <p className="text-sm text-gray-600 mb-4">{poem.genres}</p>

                        {/* Poem Body */}
                        <p className="text-gray-700 text-lg mb-6" dangerouslySetInnerHTML={{ __html: poem && poem.content }}>
                        
                        </p>

                        {/* Upvote and Comments Section */}
                        <div className="flex items-center justify-between">
                            {/* Upvote Button */}
                            <div className="flex items-center space-x-4">
                            {poem && <UpvoteButton poemId={poem._id} />}
                                
                            </div>

                            {/* Comment Button */}
                            <div className="flex items-center space-x-4">
                                <Link
                                    to={`/poem/${poem.slug}`}
                                    className="px-4 py-2 rounded-lg transition"
                                    style={{ color: 'white', backgroundColor: '#F4ACB7' }}
                                >
                                    Comments
                                </Link>
                                <span className="text-gray-600 text-lg">
                                    {poem.commentCount} Comments
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
