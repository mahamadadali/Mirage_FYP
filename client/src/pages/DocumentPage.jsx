// import { Spinner } from 'flowbite-react';
// import React, { useEffect, useState } from 'react';
// import { Link, useParams } from 'react-router-dom';
// import CommentSection from '../components/CommentSection';
// import UpvoteButton from '../components/UpvoteButton';  // Import UpvoteButton component
// import { Button } from 'flowbite-react';

// const DocumentPage = () => {
//     const { documentSlug } = useParams();
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(false);
//     const [document, setDocument] = useState(null);

//     console.log('DocumentSlug:', documentSlug);  
 
//     useEffect(() => {
//         const fetchDocument = async () => {
//             try {
//                 setLoading(true);
//                 const res = await fetch(`/api/document/getdocuments?slug=${documentSlug}`);
//                 const data = await res.json();
//                 if (!res.ok) {
//                     setError(true);
//                     setLoading(false);
//                     return;
//                 }

//                 setDocument(data.documents[0]);
//                 console.log('Document Data:', data.documents[0]);  // Log the document data
//                 setLoading(false);
//                 setError(false);
//             } catch (error) {
//                 setError(true);
//                 setLoading(false);
//                 console.error('Error fetching document:', error);
//             }
//         };

//         fetchDocument();
//     }, [documentSlug]);

//     if (loading)
//         return (
//             <div className="flex justify-center items-center min-h-screen">
//                 <Spinner size="xl" />
//             </div>
//         );

//     if (error)
//         return (
//             <div className="flex justify-center items-center min-h-screen">
//                 <p className="text-xl text-red-500">An error occurred. Please try again later.</p>
//             </div>
//         );

//     return (
//         <main className="flex justify-center items-center min-h-screen bg-gray-100">
//             <div className="p-10 w-full max-w-7xl mx-auto  rounded-lg shadow-lg min-h-[80vh]">
//                 <h1
//                     className="text-4xl mt-10 text-center font-serif max-w-2xl mx-auto lg:text-5xl"
//                     style={{ color: '#913247', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)' }}
//                 >
//                     {document && document.title}
//                 </h1>

//                 <Link to={`/search?genres=${document.genres}`} className="self-center mt-5">
//                     <Button color="gray" pill size="sm" style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
//                         {document && document.genres}
//                     </Button>
//                 </Link>

//                 <div className="flex justify-between p-3 border-b border-slate-500 mx-auto w-full">
//                     <span className="text-gray-700">{document && new Date(document.createdAt).toLocaleDateString()}</span>
//                     <span className="text-gray-700">{document && (document.content.length / 1000).toFixed(0)} mins read</span>
//                 </div>

//                 {/* Document content section */}
//                 <div className="flex justify-center items-center p-5 w-full document-content bg-white rounded-lg shadow-md mt-5 max-w-3xl mx-auto">
//                     <div className="text-center" dangerouslySetInnerHTML={{ __html: document && document.content }} />
//                 </div>

//                 {/* Upvote button section */}
//                 {document && <UpvoteButton documentId={document._id} />}  

//                 {/* Comment section */}
//                 <div className="mt-10">
//                     <CommentSection documentId={document._id} />
//                 </div>
//                 <Link to="/dashboard?tab=documents">
//           <Button 
//             type="button" 
//             style={{ 
//               color: 'white', 
//               backgroundColor: '#F4ACB7', 
//               display: 'flex', 
//               justifyContent: 'center', 
//               alignItems: 'center', 
//               width: '100%' 
//             }}
//           >
//            Back
//           </Button>
//         </Link>
//             </div>
//         </main>
//     );
// };

// export default DocumentPage;
import { Spinner } from 'flowbite-react';
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CommentSection from '../components/CommentSection';
import UpvoteButton from '../components/UpvoteButton';
import { Button } from 'flowbite-react';

const DocumentPage = () => {
    const { documentSlug } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [document, setDocument] = useState(null);

    useEffect(() => {
        const fetchDocument = async () => {
            try {
                setLoading(true);
                const res = await fetch(`/api/document/getdocuments?slug=${documentSlug}`);
                const data = await res.json();
                if (!res.ok) {
                    setError(true);
                    setLoading(false);
                    return;
                }
                setDocument(data.documents[0]);
                setLoading(false);
                setError(false);
            } catch (error) {
                setError(true);
                setLoading(false);
                console.error('Error fetching document:', error);
            }
        };

        fetchDocument();
    }, [documentSlug]);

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
        <main className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="p-6 w-full max-w-3xl mx-auto rounded-lg shadow-lg bg-white">
                <h1
                    className="text-3xl text-center font-serif mb-4"
                    style={{ color: '#913247', textShadow: '1px 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                    {document?.title}
                </h1>

                {document?.genres && (
                    <div className="text-center mb-4">
                        <Link to={`/search?genres=${document.genres}`}>
                            <Button color="gray" pill size="sm" style={{ backgroundColor: '#F4ACB7', color: 'white' }}>
                                {document.genres}
                            </Button>
                        </Link>
                    </div>
                )}

                <div className="flex justify-between text-sm text-gray-600 border-b pb-2 mb-4">
                    <span>{new Date(document?.createdAt).toLocaleDateString()}</span>
                    <span>{(document?.content.length / 1000).toFixed(0)} mins read</span>
                </div>

                <div className="document-content p-4 bg-gray-100 rounded-lg shadow-sm mb-6">
                    <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: document?.content }} />
                </div>

                <div className="flex justify-center mb-6">
                    {document && <UpvoteButton documentId={document._id} />}
                </div>

                <div className="mt-6">
                    {/* <CommentSection documentId={document._id} /> */}
                    {document && document._id && <CommentSection documentId={document._id} />}
                </div>

                <div className="text-center mt-6">
                    <Link to="/dashboard?tab=documents">
                        <Button style={{ backgroundColor: '#F4ACB7', color: 'white', width: '100%' }}>
                            Back to Dashboard
                        </Button>
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default DocumentPage;
