// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { FaUser } from "react-icons/fa";
// import { Button } from 'flowbite-react'; 
// import UpvoteButton from '../components/UpvoteButton';

// export default function DashboardUserComp() {
//     const [poems, setPoems] = useState([]);

//     useEffect(() => {
//         const fetchPoems = async () => {
//             try {
//                 const res = await fetch(`/api/poem/getpoems`);
//                 const data = await res.json();

                
//                 const updatedPoems = await Promise.all(
//                     data.poems.map(async (poem) => {
                        
//                         const upvoteRes = await fetch(`/api/upvote/count/${poem._id}`);
//                         const upvoteData = await upvoteRes.json();
                        
                       
//                         const userRes = await fetch(`/api/user/${poem.userId}`);  
//                         const userData = await userRes.json();
                        
                     
//                         const commentsRes = await fetch(`/api/comment/getPoemComments/${poem._id}`);
//                         const commentsData = await commentsRes.json();

                       
//                         const upvoteStatusRes = await fetch(`/api/upvote/check/${poem._id}`, {
//                             headers: {
//                                 Authorization: `Bearer ${localStorage.getItem('token')}`,
//                             },
//                         });
//                         const upvoteStatusData = await upvoteStatusRes.json();

//                         return {
//                             ...poem,
//                             upvoteCount: upvoteData.upvoteCount || 0,
//                             username: userData.username || "Unknown", 
//                             commentCount: commentsData.length || 0,
//                             hasUpvoted: upvoteStatusData.hasUpvoted || false,  // Ensure this is properly fetched
//                         };
//                     })
//                 );

//                 setPoems(updatedPoems);
//             } catch (error) {
//                 console.error("Error fetching poems:", error);
//             }
//         };

//         fetchPoems();
//     }, []);

//     const toggleLike = async () => {
//         try {
//             const endpoint = poem?.likedByUser ? '/api/poem/removeLike' : '/api/poem/addLike';
//             const res = await fetch(endpoint, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ poemId: poem._id }),
//             });

//             if (res.ok) {
//                 setLikeCount((prev) => (poem.likedByUser ? prev - 1 : prev + 1));
//                 // Toggle the liked status in the poem data
//                 setPoem({ ...poem, likedByUser: !poem.likedByUser });
//             } else {
//                 console.error('Failed to toggle like');
//             }
//         } catch (error) {
//             console.error('Error toggling like:', error);
//         }
//     };


//     return (
//         <div className="p-4">
//             <h1 className="text-3xl font-bold text-center mb-6"
//         style={{ color: '#9D8189' }}>Poems Stream</h1>
          
//             <div className="space-y-6">
//                 {poems.map((poem) => (
//                     <div
//                         key={poem._id}
//                         className="border rounded-lg p-6 shadow-md bg-white"
//                     >
//                         {/* User Details */}
//                         <div className="flex items-center mb-4">
//                             <FaUser className="text-gray-600 mr-2" />
//                             <p className="text-sm text-gray-500 font-medium">
//                                 {poem.username}
//                             </p>
//                         </div>

//                         {/* Poem Title and Genre */}
//                         <Link to={`/poem/${poem.slug}`}>
//                             <h2 className="text-3xl font-bold mb-2 hover:text-blue-500 transition"
//                                style={{ color: '#9D8189' }}>        
//                         {poem.title}
//                             </h2>
//                         </Link>
//                         <p className="text-sm text-gray-600 mb-4">{poem.genres}</p>

//                         {/* Poem Body */}
//                         <p className="text-gray-700 text-lg mb-6" dangerouslySetInnerHTML={{ __html: poem && poem.content }}>
                        
//                         </p>

//                         {/* Upvote and Comments Section */}
//                         <div className="flex items-center justify-between">
//                             {/* Upvote Button */}
//                             <div className="flex items-center space-x-4">
//                             {poem && <UpvoteButton poemId={poem._id} />}
                                
//                             </div>

//                             {/* Comment Button */}
//                             <div className="flex items-center space-x-4">
//                                 <Link
//                                     to={`/poem/${poem.slug}`}
//                                     className="px-4 py-2 rounded-lg transition"
//                                     style={{ color: 'white', backgroundColor: '#F4ACB7' }}
//                                 >
//                                     Comments
//                                 </Link>
//                                 <span className="text-gray-600 text-lg">
//                                     {poem.commentCount} Comments
//                                 </span>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }
// // 

import React, { useEffect, useState } from "react";
import axios from "axios";
import PoemCard from "../components/PoemCard"; // Import PoemCard

const DashboardUserComp = () => {
    const [recommendedPoems, setRecommendedPoems] = useState([]);

    useEffect(() => {
        const fetchRecommendedPoems = async () => {
            try {
                const response = await axios.get("http://localhost:3000/api/recommendations/recommended", {
                    withCredentials: true, // Ensure cookie-based auth is sent
                });

                const updatedPoems = await Promise.all(
                    response.data.map(async (poem) => {
                        try {
                            // Fetch user data
                            const userRes = await axios.get(`http://localhost:3000/api/user/${poem.userId}`);
                            const username = userRes.data.username || "Unknown";

                            // Fetch comment count
                            const commentsRes = await axios.get(`http://localhost:3000/api/comment/getPoemComments/${poem._id}`);
                            const commentCount = commentsRes.data.length || 0;

                            return {
                                ...poem,
                                writer: { username }, // Ensure username is accessible
                                commentCount, // Add comment count
                            };
                        } catch (err) {
                            console.error("Error fetching extra data for poem:", poem._id, err);
                            return poem;
                        }
                    })
                );

                setRecommendedPoems(updatedPoems);
            } catch (error) {
                console.error("Error fetching recommended poems:", error);
            }
        };

        fetchRecommendedPoems();
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center w-full"
            style={{
                maxWidth: "1000px",
                margin: "0 auto",
                paddingBottom: "50px",
                borderRadius: "5px",
                marginBottom: "1px"
            }}>

            {/* Heading */}
            <h1 className="text-4xl font-bold text-center mb-8 p-4"
                style={{
                    background: "#9D8189",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    marginTop: "20px",
                }}>
                Your Feed
            </h1>

            {/* Poem Feed */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full p-4">
                {recommendedPoems.map((poem) => (
                    <PoemCard key={poem._id} poem={poem} />
                ))}
            </div>
        </div>
    );
};

export default DashboardUserComp;
