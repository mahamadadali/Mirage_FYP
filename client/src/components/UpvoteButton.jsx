// // import { Button } from 'flowbite-react';
// // import React, { useEffect, useState } from 'react';

// // const UpvoteButton = ({ poemId }) => {
    
// //     const [upvoteCount, setUpvoteCount] = useState(0);
// //     const [hasUpvoted, setHasUpvoted] = useState(false);

// //     useEffect(() => {
// //         if (poemId) {
// //             const fetchUpvoteData = async () => {
// //                 try {
// //                     const res = await fetch(`/api/upvote/count/${poemId}`);
// //                     const data = await res.json();
// //                     setUpvoteCount(data.upvoteCount);

// //                     const userRes = await fetch(`/api/upvote/check/${poemId}`, {
// //                         headers: {
// //                             Authorization: `Bearer ${localStorage.getItem('token')}`,
// //                         },
// //                     });
// //                     const userData = await userRes.json();
// //                     setHasUpvoted(userData.hasUpvoted);
// //                 } catch (error) {
// //                     console.error('Error fetching upvote data:', error);
// //                 }
// //             };

// //             fetchUpvoteData();
// //         }
// //     }, [poemId]);

// //     const handleUpvote = async () => {
// //         try {
// //             await fetch(`/api/upvote/add`, {
// //                 method: 'POST',
// //                 headers: {
// //                     'Content-Type': 'application/json',
// //                     Authorization: `Bearer ${localStorage.getItem('token')}`,
// //                 },
// //                 body: JSON.stringify({ poemId }),
// //             });
// //             setUpvoteCount(prevCount => prevCount + 1);
// //             setHasUpvoted(true);
// //         } catch (error) {
// //             console.error('Error upvoting', error);
// //         }
// //     };

// //     const handleRemoveUpvote = async () => {
// //         try {
// //             await fetch(`/api/upvote/remove`, {
// //                 method: 'DELETE',
// //                 headers: {
// //                     'Content-Type': 'application/json',
// //                     Authorization: `Bearer ${localStorage.getItem('token')}`,
// //                 },
// //                 body: JSON.stringify({ poemId }),
// //             });
// //             setUpvoteCount(prevCount => prevCount - 1);
// //             setHasUpvoted(false);
// //         } catch (error) {
// //             console.error('Error removing upvote', error);
// //         }
// //     };

// //     return (
// //         <div className="mt-5 text-center">
// //             <Button
// //                 onClick={hasUpvoted ? handleRemoveUpvote : handleUpvote}
// //                 color={hasUpvoted ? 'red' : 'green'}
// //                 pill
// //             >
// //                 {hasUpvoted ? 'Remove Upvote' : 'Upvote'}
// //             </Button>
// //             <p className="mt-2 text-xl">Upvotes: {upvoteCount}</p>
// //         </div>
// //     );
// // };

// // export default UpvoteButton;
// import { Button } from 'flowbite-react';
// import React, { useEffect, useState } from 'react';
// import { FaThumbsUp } from 'react-icons/fa';

// const UpvoteButton = ({ poemId }) => {
//     const [upvoteCount, setUpvoteCount] = useState(0);
//     const [hasUpvoted, setHasUpvoted] = useState(false);

//     useEffect(() => {
//         if (poemId) {
//             const fetchUpvoteData = async () => {
//                 try {
//                     const res = await fetch(`/api/upvote/count/${poemId}`);
//                     const data = await res.json();
//                     setUpvoteCount(data.upvoteCount);

//                     const userRes = await fetch(`/api/upvote/check/${poemId}`, {
//                         headers: {
//                             Authorization: `Bearer ${localStorage.getItem('token')}`,
//                         },
//                     });
//                     const userData = await userRes.json();
//                     setHasUpvoted(userData.hasUpvoted);
//                 } catch (error) {
//                     console.error('Error fetching upvote data:', error);
//                 }
//             };

//             fetchUpvoteData();
//         }
//     }, [poemId]);

//     const handleUpvote = async () => {
//         try {
//             await fetch(`/api/upvote/add`, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     Authorization: `Bearer ${localStorage.getItem('token')}`,
//                 },
//                 body: JSON.stringify({ poemId }),
//             });
//             setUpvoteCount(prevCount => prevCount + 1);
//             setHasUpvoted(true);
//         } catch (error) {
//             console.error('Error upvoting', error);
//         }
//     };

//     const handleRemoveUpvote = async () => {
//         try {
//             await fetch(`/api/upvote/remove`, {
//                 method: 'DELETE',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     Authorization: `Bearer ${localStorage.getItem('token')}`,
//                 },
//                 body: JSON.stringify({ poemId }),
//             });
//             setUpvoteCount(prevCount => prevCount - 1);
//             setHasUpvoted(false);
//         } catch (error) {
//             console.error('Error removing upvote', error);
//         }
//     };

//     return (
//         <div className="mt-5 text-center flex items-center justify-center space-x-4">
//             <Button
//                 onClick={hasUpvoted ? handleRemoveUpvote : handleUpvote}
//                 className="outline-none bg-transparent" 
//             >
//                 <FaThumbsUp
//                     style={{
//                         color: hasUpvoted ? '#F4ACB7' : '#3D3A4B', 
//                     }}
//                     size={24} 
//                 />
//             </Button>
//             <p className="text-xl">{upvoteCount}</p>
//         </div>
//     );
// };

// export default UpvoteButton;
import { HiOutlineHeart, HiHeart } from 'react-icons/hi2';
import { Button } from 'flowbite-react';
import React, { useEffect, useState } from 'react';

const UpvoteButton = ({ poemId }) => {
    const [upvoteCount, setUpvoteCount] = useState(0);
    const [hasUpvoted, setHasUpvoted] = useState(false);

    useEffect(() => {
        if (poemId) {
            const fetchUpvoteData = async () => {
                try {
                    const res = await fetch(`/api/upvote/count/${poemId}`);
                    const data = await res.json();
                    setUpvoteCount(data.upvoteCount);

                    const userRes = await fetch(`/api/upvote/check/${poemId}`, {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem('token')}`,
                        },
                    });
                    const userData = await userRes.json();
                    setHasUpvoted(userData.hasUpvoted);
                } catch (error) {
                    console.error('Error fetching upvote data:', error);
                }
            };

            fetchUpvoteData();
        }
    }, [poemId]);

    const handleUpvote = async () => {
        try {
            await fetch(`/api/upvote/add`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify({ poemId }),
            });
            setUpvoteCount(prevCount => prevCount + 1);
            setHasUpvoted(true);
        } catch (error) {
            console.error('Error upvoting', error);
        }
    };

    const handleRemoveUpvote = async () => {
        try {
            await fetch(`/api/upvote/remove`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify({ poemId }),
            });
            setUpvoteCount(prevCount => prevCount - 1);
            setHasUpvoted(false);
        } catch (error) {
            console.error('Error removing upvote', error);
        }
    };

    return (
        <div className="text-center flex items-center justify-center space-x-2">
            <Button
                onClick={hasUpvoted ? handleRemoveUpvote : handleUpvote}
                className="outline-none bg-transparent"
            >
                {hasUpvoted ? (
                    <HiHeart style={{ color: '#F4ACB7' }} size={24} />
                ) : (
                    <HiOutlineHeart style={{ color: '#3D3A4B' }} size={24} />
                )}
            </Button>
            <p className="text-sm text-gray-600">{upvoteCount}</p>
        </div>
    );
};

export default UpvoteButton;
