import { Spinner } from 'flowbite-react';
import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from 'react-icons/io'; 
import CommentSection from '../components/CommentSection';
import UpvoteButton from '../components/UpvoteButton';
import { Button } from 'flowbite-react';
import DashSidebar from '../components/DashSidebar';

const DocumentPage = () => {
    const { documentSlug } = useParams();
    const navigate = useNavigate();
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

    const handleBack = () => {
        navigate(-1); 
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
            <div className="p-3 w-[70%] mx-auto min-h-screen">
            
        <main className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="p-6 w-full max-w-3xl mx-auto rounded-lg shadow-lg bg-white">
                {/* Back button */}
                <div className="mb-4">
                    <button
                        onClick={handleBack}
                        className="flex items-center text-[#3D3A4B] text-sm"
                    >
                        <IoIosArrowBack className="mr-2" />
                        Back
                    </button>
                </div>

                {/* Document title */}
                <h1
                    className="text-3xl text-center font-serif mb-4"
                    style={{ color: '#913247', textShadow: '1px 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                    {document?.title}
                </h1>

                {/* Document genre */}
                {document?.genres && (
                    <div className="text-center mb-4">
                        <Link to={`/search?genres=${document.genres}`}>
                            <Button color="gray" pill size="sm" style={{ backgroundColor: '#F4ACB7', color: 'white' }}>
                                {document.genres}
                            </Button>
                        </Link>
                    </div>
                )}

                {/* Document metadata */}
                <div className="flex justify-between text-sm text-gray-600 border-b pb-2 mb-4">
                    <span>{new Date(document?.createdAt).toLocaleDateString()}</span>
                    <span>{(document?.content.length / 1000).toFixed(0)} mins read</span>
                </div>

                {/* Document content */}
                <div className="document-content p-4 bg-gray-100 rounded-lg shadow-sm mb-6">
                    <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: document?.content }} />
                </div>

                <div className="flex items-center justify-between mt-4">
                <div className="flex justify-center mb-6">
                    {document && <UpvoteButton documentId={document._id} />}
                </div>

                {/* Comment section */}
                <div className="mt-6">
                    {document && document._id && <CommentSection documentId={document._id} />}
                </div>
                </div>
            </div>
        </main>
        </div>
        </div>
    );
};

export default DocumentPage;
