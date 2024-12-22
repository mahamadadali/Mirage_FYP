import PropTypes from 'prop-types'; // For prop validation
import { Link } from 'react-router-dom';

const DocumentItem = ({ document }) => {
  // A helper function to render the content nicely
  const renderContent = (content) => {
    if (Array.isArray(content)) {
      return content.map((item, index) => {
        if (item.type === 'paragraph') {
          return (
            <p key={index} className="text-gray-600 mt-2">
              {item.children.map((child, i) => (
                <span key={i}>{child.text}</span>
              ))}
            </p>
          );
        }
        return null; // Handle other types of content if needed
      });
    }
    return <p className="text-gray-600 mt-2">No content available.</p>;
  };

  return (
    <div className="mb-4 p-4 border border-gray-300 rounded shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Document Name */}
      <h3 className="text-xl font-semibold text-gray-800">{document.name}</h3>

      {/* Document Content (if exists) */}
      {document.content && renderContent(document.content)}

      {/* Owner and Collaborators */}
      <p className="text-gray-600 mt-2">
        Owner: {document.owner}
      </p>
      <p className="text-gray-600 mt-2">
        Collaborators: {document.collaborators.length}
      </p>

      {/* Edit Link */}
      <Link
        to={`/editDocument?tab=edit&docId=${document._id}`}
        className="text-blue-500 mt-3 inline-block hover:underline"
      >
        Edit Document
      </Link>
    </div>
  );
};

// PropTypes for validation
DocumentItem.propTypes = {
  document: PropTypes.shape({
    _id: PropTypes.string.isRequired, // Ensure `_id` is a string (ObjectId from MongoDB)
    name: PropTypes.string.isRequired,
    content: PropTypes.array, // Optional, array of content objects
    owner: PropTypes.string.isRequired,
    collaborators: PropTypes.array, // Optional, list of collaborators
  }).isRequired,
};

export default DocumentItem;
