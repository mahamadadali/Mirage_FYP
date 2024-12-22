import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import DashSidebar from '../components/DashSidebar';
import DocumentItem from '../components/DocumentItem';

const MyDocuments = () => {
  const location = useLocation();
  const [tab, setTab] = useState('');
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newDocumentName, setNewDocumentName] = useState(''); // Updated to match the schema field

  // Fetch documents dynamically (replace with real API)
  const fetchDocuments = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/documents');
      if (!response.ok) {
        throw new Error('Failed to fetch documents');
      }
      const data = await response.json();
      setDocuments(data);
    } catch (error) {
      console.error('Error fetching documents:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateDocument = async () => {
    if (!newDocumentName.trim()) {
      alert('Please enter a name for the new document.');
      return;
    }

    try {
      const response = await fetch('/api/documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newDocumentName, collaborators: [] }), // Use "name" to match schema
      });

      if (!response.ok) {
        throw new Error('Failed to create document');
      }

      const newDocument = await response.json();
      setDocuments((prevDocuments) => [...prevDocuments, newDocument]); // Update state with the new document
      setNewDocumentName(''); // Reset the input field
    } catch (error) {
      console.error('Error creating document:', error);
      alert('An error occurred while creating the document. Please try again.');
    }
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');
    if (tabFromUrl) {
      setTab(tabFromUrl);
    }

    // Fetch documents when the component mounts
    fetchDocuments();
  }, [location.search]);

  if (isLoading) {
    return <div>Loading documents...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="md:w-56">
        <DashSidebar />
      </div>

      {/* Documents Section */}
      <div className="flex-1 p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">My Documents</h1>
        </div>

        {/* Create Document Section */}
        <div className="mb-6 flex items-center space-x-4">
          <input
            type="text"
            value={newDocumentName}
            onChange={(e) => setNewDocumentName(e.target.value)}
            placeholder="Enter document name"
            className="border border-gray-300 p-2 rounded flex-1 placeholder-gray-500"
          />
          <button
            onClick={handleCreateDocument}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Create Document
          </button>
        </div>

        {/* Documents List */}
        <div>
          {documents.length > 0 ? (
            documents.map((doc) => (
              <DocumentItem key={doc._id} document={doc} />
            ))
          ) : (
            <p>No documents found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyDocuments;