// // import { useEffect, useState } from "react";
// // import { Link } from "react-router-dom";
// // import { FaUser } from "react-icons/fa";
// // import { Button } from 'flowbite-react'; 
// // import UpvoteButton from '../components/UpvoteButton';

// // export default function DashboardUserComp() {
// //     const [poems, setPoems] = useState([]);

// //     useEffect(() => {
// //         const fetchPoems = async () => {
// //             try {
// //                 const res = await fetch(`/api/poem/getpoems`);
// //                 const data = await res.json();

                
// //                 const updatedPoems = await Promise.all(
// //                     data.poems.map(async (poem) => {
                        
// //                         const upvoteRes = await fetch(`/api/upvote/count/${poem._id}`);
// //                         const upvoteData = await upvoteRes.json();
                        
                       
// //                         const userRes = await fetch(`/api/user/${poem.userId}`);  
// //                         const userData = await userRes.json();
                        
                     
// //                         const commentsRes = await fetch(`/api/comment/getPoemComments/${poem._id}`);
// //                         const commentsData = await commentsRes.json();

                       
// //                         const upvoteStatusRes = await fetch(`/api/upvote/check/${poem._id}`, {
// //                             headers: {
// //                                 Authorization: `Bearer ${localStorage.getItem('token')}`,
// //                             },
// //                         });
// //                         const upvoteStatusData = await upvoteStatusRes.json();

// //                         return {
// //                             ...poem,
// //                             upvoteCount: upvoteData.upvoteCount || 0,
// //                             username: userData.username || "Unknown", 
// //                             commentCount: commentsData.length || 0,
// //                             hasUpvoted: upvoteStatusData.hasUpvoted || false,  // Ensure this is properly fetched
// //                         };
// //                     })
// //                 );

// //                 setPoems(updatedPoems);
// //             } catch (error) {
// //                 console.error("Error fetching poems:", error);
// //             }
// //         };

// //         fetchPoems();
// //     }, []);

// //     const toggleLike = async () => {
// //         try {
// //             const endpoint = poem?.likedByUser ? '/api/poem/removeLike' : '/api/poem/addLike';
// //             const res = await fetch(endpoint, {
// //                 method: 'POST',
// //                 headers: {
// //                     'Content-Type': 'application/json',
// //                 },
// //                 body: JSON.stringify({ poemId: poem._id }),
// //             });

// //             if (res.ok) {
// //                 setLikeCount((prev) => (poem.likedByUser ? prev - 1 : prev + 1));
// //                 // Toggle the liked status in the poem data
// //                 setPoem({ ...poem, likedByUser: !poem.likedByUser });
// //             } else {
// //                 console.error('Failed to toggle like');
// //             }
// //         } catch (error) {
// //             console.error('Error toggling like:', error);
// //         }
// //     };


// //     return (
// //         <div className="p-4">
// //             <h1 className="text-3xl font-bold text-center mb-6"
// //         style={{ color: '#9D8189' }}>Poems Stream</h1>
          
// //             <div className="space-y-6">
// //                 {poems.map((poem) => (
// //                     <div
// //                         key={poem._id}
// //                         className="border rounded-lg p-6 shadow-md bg-white"
// //                     >
// //                         {/* User Details */}
// //                         <div className="flex items-center mb-4">
// //                             <FaUser className="text-gray-600 mr-2" />
// //                             <p className="text-sm text-gray-500 font-medium">
// //                                 {poem.username}
// //                             </p>
// //                         </div>

// //                         {/* Poem Title and Genre */}
// //                         <Link to={`/poem/${poem.slug}`}>
// //                             <h2 className="text-3xl font-bold mb-2 hover:text-blue-500 transition"
// //                                style={{ color: '#9D8189' }}>        
// //                         {poem.title}
// //                             </h2>
// //                         </Link>
// //                         <p className="text-sm text-gray-600 mb-4">{poem.genres}</p>

// //                         {/* Poem Body */}
// //                         <p className="text-gray-700 text-lg mb-6" dangerouslySetInnerHTML={{ __html: poem && poem.content }}>
                        
// //                         </p>

// //                         {/* Upvote and Comments Section */}
// //                         <div className="flex items-center justify-between">
// //                             {/* Upvote Button */}
// //                             <div className="flex items-center space-x-4">
// //                             {poem && <UpvoteButton poemId={poem._id} />}
                                
// //                             </div>

// //                             {/* Comment Button */}
// //                             <div className="flex items-center space-x-4">
// //                                 <Link
// //                                     to={`/poem/${poem.slug}`}
// //                                     className="px-4 py-2 rounded-lg transition"
// //                                     style={{ color: 'white', backgroundColor: '#F4ACB7' }}
// //                                 >
// //                                     Comments
// //                                 </Link>
// //                                 <span className="text-gray-600 text-lg">
// //                                     {poem.commentCount} Comments
// //                                 </span>
// //                             </div>
// //                         </div>
// //                     </div>
// //                 ))}
// //             </div>
// //         </div>
// //     );
// // }
// // // 

// // *******correct code for old api**
// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import PoemCard from "../components/PoemCard";

// // const DashboardUserComp = () => {
// //     const [poems, setPoems] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [error, setError] = useState(null);

// //     useEffect(() => {
// //         const fetchRecommendedPoems = async () => {
// //             try {
// //                 // Fetch poems from the recommended endpoint
// //                 const response = await axios.get("/api/recommendations/recommended"); 
// //                 const recommendedPoems = response.data.filter(poem => poem.isRecommended); 
// //                 const sortedPoems = recommendedPoems.sort((a, b) => b.score - a.score); 
// //                 setPoems(sortedPoems);
// //             } catch (err) {
// //                 console.error("Failed to fetch poems:", err);
// //                 setError("Could not load poems.");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchRecommendedPoems();
// //     }, []);

// //     return (
// //         <div
// //             className="min-h-screen flex flex-col items-center w-full"
// //             style={{
// //                 maxWidth: "1000px",
// //                 margin: "0 auto",
// //                 paddingBottom: "50px",
// //                 borderRadius: "5px",
// //                 marginBottom: "1px"
// //             }}
// //         >
// //             <h1
// //                 className="text-4xl font-bold text-center mb-8 p-4"
// //                 style={{
// //                     background: "#9D8189",
// //                     WebkitBackgroundClip: "text",
// //                     WebkitTextFillColor: "transparent",
// //                     marginTop: "20px"
// //                 }}
// //             >
// //                 Your Feed
// //             </h1>

// //             {loading ? (
// //                 <p className="text-gray-500">Loading poems...</p>
// //             ) : error ? (
// //                 <p className="text-red-500">{error}</p>
// //             ) : (
// //                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 w-full p-4">
// //                     {poems.map((poem, idx) => (
// //                         <div key={poem._id || idx} className="relative">
// //                             {/* Show badge only for top 3 poems */}
// //                             {idx < 3 && (
// //                                 <div className="absolute top-[-12px] left-2 bg-white text-xs text-black px-2 py-1 rounded-full shadow-sm z-10">
// //                                     🎯
// //                                 </div>
// //                             )}
// //                             <PoemCard poem={poem} />
// //                         </div>
// //                     ))}
// //                 </div>
// //             )}
// //         </div>
// //     );
// // };

// // export default DashboardUserComp;
// // ****correct code**

// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import PoemCarousel from "../components/PoemCarousel";

// // const DashboardUserComp = () => {
// //     const [poems, setPoems] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [error, setError] = useState(null);

// //     useEffect(() => {
// //         const fetchRecommendedPoems = async () => {
// //             try {
// //                 const response = await axios.get("/api/recommendations/recommended"); // Adjust this endpoint if needed
// //                 const recommendedPoems = response.data.filter(poem => poem.isRecommended); // Only select recommended poems
// //                 const sortedPoems = recommendedPoems.sort((a, b) => b.score - a.score); // Sort by score in descending order
// //                 setPoems(sortedPoems);
// //             } catch (err) {
// //                 console.error("Failed to fetch poems:", err);
// //                 setError("Could not load poems.");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchRecommendedPoems();
// //     }, []);

// //     return (
// //         <div
// //             className="min-h-screen flex flex-col items-center w-full"
// //             style={{
// //                 margin: "0 auto",
// //                 paddingBottom: "50px",
// //                 borderRadius: "5px",
// //                 marginBottom: "1px",
// //                 width: "100%", // Ensure the main container takes full width
// //             }}
// //         >
// //             <h1
// //                 className="text-4xl font-bold text-center mb-8 p-4"
// //                 style={{
// //                     background: "#9D8189",
// //                     WebkitBackgroundClip: "text",
// //                     WebkitTextFillColor: "transparent",
// //                     marginTop: "20px"
// //                 }}
// //             >
// //                 Your Feed
// //             </h1>

// //             {loading ? (
// //                 <p className="text-gray-500">Loading poems...</p>
// //             ) : error ? (
// //                 <p className="text-red-500">{error}</p>
// //             ) : (
// //                 <div className="flex w-full" style={{ maxWidth: "100%" }}>
// //                     {/* Ensure the container takes remaining space, subtracting the sidebar width */}
// //                     <div style={{ 
// //                         flex: 1, 
// //                         overflowX: "hidden", 
// //                         paddingLeft: "20px", // Adjust padding to avoid overlap with the sidebar
// //                         paddingRight: "20px", // Ensure no content overflows to the right
// //                         boxSizing: "border-box",
// //                     }}>
// //                         <PoemCarousel poems={poems} />
// //                     </div>
// //                 </div>
// //             )}
// //         </div>
// //     );
// // };

// // export default DashboardUserComp;
// // 
// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import { useSelector } from "react-redux";
// // import PoemCard from "../components/PoemCard";

// // const DashboardUserComp = () => {
// //     const [poems, setPoems] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [error, setError] = useState(null);

// //     const { currentUser } = useSelector((state) => state.user);

// //     // Debugging info
// //     // console.log("DashboardUserComp mounted. currentUser:", currentUser);

// //     useEffect(() => {
// //         const fetchRecommendedPoems = async () => {
// //             if (!currentUser || !currentUser._id) {
// //                 console.log("Waiting for currentUser...");
// //                 return;
// //             }

// //             // console.log("Fetching recommendations for:", currentUser._id);

// //             try {
// //                 console.log(currentUser._id);
// //                 const response = await axios.get(`/api/recommendations/${currentUser._id}`);
// //                 console.log(response.data);
// //                 const sortedPoems = response.data.poems.sort((a, b) => b.score - a.score);
// //                 setPoems(sortedPoems);
// //             } catch (err) {
// //                 console.error("Failed to fetch poems:", err);
// //                 setError("Could not load poems.");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchRecommendedPoems();
// //     }, [currentUser?._id]); // Trigger effect once _id is ready

// //     return (
// //         <div
// //             className="min-h-screen flex flex-col items-center w-full"
// //             style={{
// //                 maxWidth: "1000px",
// //                 margin: "0 auto",
// //                 paddingBottom: "50px",
// //                 borderRadius: "5px",
// //                 marginBottom: "1px",
// //             }}
// //         >
// //             <h1
// //                 className="text-4xl font-bold text-center mb-8 p-4"
// //                 style={{
// //                     background: "#9D8189",
// //                     WebkitBackgroundClip: "text",
// //                     WebkitTextFillColor: "transparent",
// //                     marginTop: "20px",
// //                 }}
// //             >
// //                 Your Feed
// //             </h1>

// //             {loading ? (
// //                 <p className="text-gray-500">Loading poems...</p>
// //             ) : error ? (
// //                 <p className="text-red-500">{error}</p>
// //             ) : (
// //                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 w-full p-4">
// //                     {poems.map((poem, idx) => (
// //                         <div key={poem._id || idx} className="relative">
// //                             {idx < 3 && (
// //                                 <div className="absolute top-[-12px] left-2 bg-white text-xs text-black px-2 py-1 rounded-full shadow-sm z-10">
// //                                     🎯
// //                                 </div>
// //                             )}
// //                             <PoemCard poem={poem} />
// //                         </div>
// //                     ))}
// //                 </div>
// //             )}
// //         </div>
// //     );
// // };

// // export default DashboardUserComp;

// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import PoemCard from "../components/PoemCard";

// // const DashboardUserComp = () => {
// //     const [poems, setPoems] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [error, setError] = useState(null);

// //     useEffect(() => {
// //         const fetchRecommendedPoems = async () => {
// //             try {
// //                 // Fetch poems from the recommended endpoint
// //                 const response = await axios.get("/api/recommendations/recommended"); // Adjust this endpoint if needed
// //                 const recommendedPoems = response.data.filter(poem => poem.isRecommended); // Only select recommended poems
// //                 const sortedPoems = recommendedPoems.sort((a, b) => b.score - a.score); // Sort by score in descending order
// //                 setPoems(sortedPoems);
// //             } catch (err) {
// //                 console.error("Failed to fetch poems:", err);
// //                 setError("Could not load poems.");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchRecommendedPoems();
// //     }, []);

// //     return (
// //         <div
// //             className="min-h-screen flex flex-col items-center w-full"
// //             style={{
// //                 maxWidth: "1000px",
// //                 margin: "0 auto",
// //                 paddingBottom: "50px",
// //                 borderRadius: "5px",
// //                 marginBottom: "1px"
// //             }}
// //         >
// //             <h1
// //                 className="text-4xl font-bold text-center mb-8 p-4"
// //                 style={{
// //                     background: "#9D8189",
// //                     WebkitBackgroundClip: "text",
// //                     WebkitTextFillColor: "transparent",
// //                     marginTop: "20px"
// //                 }}
// //             >
// //                 Your Feed
// //             </h1>

// //             {loading ? (
// //                 <p className="text-gray-500">Loading poems...</p>
// //             ) : error ? (
// //                 <p className="text-red-500">{error}</p>
// //             ) : (
// //                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 w-full p-4">
// //                     {poems.map((poem, idx) => (
// //                         <div key={poem._id || idx} className="relative">
// //                             {/* Show badge only for top 3 poems */}
// //                             {idx < 3 && (
// //                                 <div className="absolute top-[-12px] left-2 bg-white text-xs text-black px-2 py-1 rounded-full shadow-sm z-10">
// //                                     🎯
// //                                 </div>
// //                             )}
// //                             <PoemCard poem={poem} />
// //                         </div>
// //                     ))}
// //                 </div>
// //             )}
// //         </div>
// //     );
// // };

// // export default DashboardUserComp;


// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import PoemCarousel from "../components/PoemCarousel"; // ✅ import the carousel

// // const DashboardUserComp = () => {
// //     const [poems, setPoems] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [error, setError] = useState(null);

// //     useEffect(() => {
// //         const fetchRecommendedPoems = async () => {
// //             try {
// //                 const token = localStorage.getItem("token");
// //                 const response = await axios.get("/api/recommendations/recommended", {
// //                     headers: {
// //                         Authorization: `Bearer ${token}`, // ✅ Ensure secure fetch
// //                     },
// //                 });
// //                  console.log("🚀 Response from /recommended:", response.data);
// //                 const recommendedPoems = response.data.filter(poem => poem.isRecommended);
// //                 const sortedPoems = recommendedPoems.sort((a, b) => b.score - a.score);
// //                 setPoems(sortedPoems);
// //                 // setPoems(response.data);
// //                 console.log("✅ Poems is array:", Array.isArray(response.data));
// //             } catch (err) {
// //                 console.error("Failed to fetch poems:", err);
// //                 setError("Could not load poems.");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchRecommendedPoems();
// //     }, []);

// //     return (
// //         <div
// //             className="min-h-screen flex flex-col items-center w-full"
// //             style={{
// //                 maxWidth: "1000px",
// //                 margin: "0 auto",
// //                 paddingBottom: "50px",
// //                 borderRadius: "5px",
// //                 marginBottom: "1px"
// //             }}
// //         >
// //             <h1
// //                 className="text-4xl font-bold text-center"
// //                 style={{
// //                     background: "#9D8189",
// //                     WebkitBackgroundClip: "text",
// //                     WebkitTextFillColor: "transparent",
// //                     marginTop: "10px"
// //                 }}
// //             >
// //                 Your Feed
// //             </h1>
// //                 {/* {(() => {
// //                     console.log("loading", loading);
// //                     console.log("error", error);
// //                     console.log("poems", poems);
// //                     console.log("poems.length", poems.length);
// //                     console.log("Array.isArray(poems)", Array.isArray(poems));
// //                     return null;
// //                 })()} */}

// //             {loading ? (
// //                 <p className="text-gray-500">Loading poems...</p>
// //             ) : error ? (
// //                 <p className="text-red-500">{error}</p>
// //             ) : poems.length > 0 ? (
// //                 <PoemCarousel poems={poems} />
// //             ) : (
// //                 <p className="text-gray-500">No recommended poems available.</p>
// //             )}
// //         </div>
// //     );
// // };

// // export default DashboardUserComp;



// // // Constrain-based RS
// // // import { useEffect, useState } from "react";
// // // import axios from "axios";
// // // import { useSelector } from "react-redux";
// // // import PoemCarousel from "../components/PoemCarousel";

// // // const DashboardUserComp = () => {
// // //     const [poems, setPoems] = useState([]);
// // //     const [loading, setLoading] = useState(true);
// // //     const [error, setError] = useState(null);

// // //     const { currentUser } = useSelector((state) => state.user);

// // //     useEffect(() => {
// // //         const fetchRecommendedPoems = async () => {
// // //             if (!currentUser || !currentUser._id) {
// // //                 console.log("Waiting for currentUser...");
// // //                 return;
// // //             }

// // //             try {
// // //                 const response = await axios.get(`/api/recommendations/${currentUser._id}`);
// // //                 const sortedPoems = response.data.poems.sort((a, b) => b.score - a.score);
// // //                 setPoems(sortedPoems);
// // //             } catch (err) {
// // //                 console.error("Failed to fetch poems:", err);
// // //                 setError("Could not load poems.");
// // //             } finally {
// // //                 setLoading(false);
// // //             }
// // //         };

// // //         fetchRecommendedPoems();
// // //     }, [currentUser?._id]);

// // //     return (
// // //         <div
// // //             className="min-h-screen flex flex-col items-center w-full overflow-x-hidden no-scrollbar"
// // //             style={{
// // //                 maxWidth: "1000px",
// // //                 margin: "0 auto",
// // //                 paddingBottom: "50px",
// // //                 borderRadius: "5px",
// // //                 marginBottom: "1px",
// // //             }}
// // //         >
// // //             <h1
// // //                 className="text-4xl font-bold text-center mb-8 p-4"
// // //                 style={{
// // //                     background: "#9D8189",
// // //                     WebkitBackgroundClip: "text",
// // //                     WebkitTextFillColor: "transparent",
// // //                     marginTop: "20px",
// // //                 }}
// // //             >
// // //                 Your Feed
// // //             </h1>

// // //             {loading ? (
// // //                 <p className="text-gray-500">Loading poems...</p>
// // //             ) : error ? (
// // //                 <p className="text-red-500">{error}</p>
// // //             ) : poems.length === 0 ? (
// // //                 <p className="text-gray-500">No recommendations available yet.</p>
// // //             ) : (
// // //                 <PoemCarousel poems={poems} />
// // //             )}
// // //         </div>
// // //     );
// // // };

// // // export default DashboardUserComp;
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useSelector, useDispatch } from "react-redux";
// import PoemCarousel from "../components/PoemCarousel";
// import { updateSuccess } from "../redux/user/userSlice"; // ✅ for updating firstLogin in redux

// const DashboardUserComp = () => {
//     const [poems, setPoems] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     const { currentUser } = useSelector((state) => state.user);
//     const dispatch = useDispatch();

//     // useEffect(() => {
//     //     const fetchPoems = async () => {
//     //         if (!currentUser) return;

//     //         try {
//     //             let response;

//     //             // ✅ Decide based on firstLogin
//     //             if (currentUser.firstLogin) {
//     //                 console.log("🧠 First login — using constraint-based recommendations");
//     //                 response = await axios.get(`/api/recommendations/${currentUser._id}`);
                    
//     //                 // ✅ Once fetched, mark firstLogin as false
//     //                 await axios.post("/api/auth/markFirstLoginComplete", {}, { withCredentials: true });

//     //                 // ✅ Update redux store
//     //                 dispatch(updateSuccess({ ...currentUser, firstLogin: false }));
//     //             } else {
//     //                 console.log("💡 Returning user — using content-based recommendations");
//     //                 const token = localStorage.getItem("token");
//     //                 response = await axios.get("/api/recommendations/recommended", {
//     //                     headers: {
//     //                         Authorization: `Bearer ${token}`,
//     //                     },
//     //                 });

//     //                 // filter and sort if needed
//     //                 const recommendedPoems = response.data.filter(poem => poem.isRecommended);
//     //                 response.data = recommendedPoems.sort((a, b) => b.score - a.score);
//     //             }

//     //             setPoems(response.data.poems || response.data); // handle both formats
//     //         } catch (err) {
//     //             console.error("❌ Failed to fetch poems:", err);
//     //             setError("Could not load poems.");
//     //         } finally {
//     //             setLoading(false);
//     //         }
//     //     };

//     //     fetchPoems();
//     // }, [currentUser]);

//     useEffect(() => {
//     const fetchPoems = async () => {
//         if (!currentUser) return;

//         setLoading(true);
//         setError(null);

//         try {
//             let poemsData = [];

//             if (currentUser.firstLogin) {
//                 console.log("🧠 First login — using constraint-based recommendations");

//                 const res = await axios.get(`/api/recommendations/${currentUser._id}`);
//                 poemsData = res.data.poems || [];

//                 // ✅ Update firstLogin on server and Redux
//                 await axios.post("/api/auth/markFirstLoginComplete", {}, { withCredentials: true });
//                 dispatch(updateSuccess({ ...currentUser, firstLogin: false }));

//             } else {
//                 console.log("💡 Returning user — using content-based recommendations");

//                 const token = localStorage.getItem("token");
//                 const res = await axios.get("/api/recommendations/recommended", {
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                     },
//                 });

//                 const recommendedPoems = res.data.filter(poem => poem.isRecommended);
//                 poemsData = recommendedPoems.sort((a, b) => b.score - a.score);
//             }

//             setPoems(poemsData);
//         } catch (err) {
//             console.error("❌ Failed to fetch poems:", err);
//             setError("Could not load poems.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     fetchPoems();
// }, [currentUser]);

//     return (
//         <div
//             className="min-h-screen flex flex-col items-center w-full"
//             style={{
//                 maxWidth: "1000px",
//                 margin: "0 auto",
//                 paddingBottom: "50px",
//                 borderRadius: "5px",
//                 marginBottom: "1px"
//             }}
//         >
//             <h1
//                 className="text-4xl font-bold text-center"
//                 style={{
//                     background: "#9D8189",
//                     WebkitBackgroundClip: "text",
//                     WebkitTextFillColor: "transparent",
//                     marginTop: "10px"
//                 }}
//             >
//                 Your Feed
//             </h1>

//             {loading ? (
//                 <p className="text-gray-500">Loading poems...</p>
//             ) : error ? (
//                 <p className="text-red-500">{error}</p>
//             ) : poems.length > 0 ? (
//                 <PoemCarousel poems={poems} />
//             ) : (
//                 <p className="text-gray-500">No recommended poems available.</p>
//             )}
//         </div>
//     );
// };

// export default DashboardUserComp;
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { updateSuccess } from "../redux/user/userSlice";
import PoemCarousel from "../components/PoemCarousel";

const DashboardUserComp = () => {
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);

    const [poems, setPoems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [hasFetched, setHasFetched] = useState(false); // ✅ prevent double fetch

    useEffect(() => {
        const fetchPoems = async () => {
            if (!currentUser || hasFetched) return;

            console.log("📦 currentUser object:", currentUser);
            setHasFetched(true); // ✅ Run once
            setLoading(true);
            setError(null);

            try {
                let poemsData = [];

                if (currentUser.firstLogin) {
                    console.log("🧠 First login — using constraint-based recommendations");

                    const res = await axios.get(`/api/recommendations/${currentUser._id}`);
                    poemsData = res.data.poems || [];

                    // 🔁 Mark firstLogin complete
                    await axios.post("/api/auth/markFirstLoginComplete", {}, { withCredentials: true });
                    dispatch(updateSuccess({ ...currentUser, firstLogin: false }));
                } else {
                    console.log("💡 Returning user — using content-based recommendations");

                    const token = localStorage.getItem("token");
                    const res = await axios.get("/api/recommendations/recommended", {
                        headers: { Authorization: `Bearer ${token}` },
                    });

                    const recommendedPoems = res.data.filter(poem => poem.isRecommended);
                    poemsData = recommendedPoems.sort((a, b) => b.score - a.score);
                }

                setPoems(poemsData);
            } catch (err) {
                console.error("❌ Failed to fetch poems:", err);
                setError("Could not load poems.");
            } finally {
                setLoading(false);
            }
        };

        fetchPoems();
    }, [currentUser, hasFetched, dispatch]);

    return (
        <div
            className="min-h-screen flex flex-col items-start w-full overflow-x-hidden no-scrollbar"
            style={{
                maxWidth: "1000px",
                margin: "0 auto",
                paddingBottom: "50px",
                borderRadius: "5px",
                marginBottom: "1px",
            }}
        >
            <h1
                className="text-4xl font-bold p-2 text-left"
                style={{
                    background: "#9D8189",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                   // marginTop: "20px", 
                }}
            >
                Your Feed
            </h1>

            {loading ? (
                <p className="text-gray-500">Loading poems...</p>
            ) : error ? (
                <p className="text-red-500">{error}</p>
            ) : poems.length > 0 ? (
                <PoemCarousel poems={poems} />
            ) : (
                <p className="text-gray-500">No recommended poems available.</p>
            )}
        </div>
    );
};

export default DashboardUserComp;
