import PropTypes from 'prop-types'; // For prop validation
import { Link } from 'react-router-dom';

const DocumentItem = ({ document }) => {
  return (
    <div className="mb-4 p-4 border border-gray-300 rounded shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Title */}
      <h3 className="text-xl font-semibold text-gray-800">{document.title}</h3>

      {/* Description */}
      {document.description && (
        <p className="text-gray-600 mt-2">{document.description}</p>
      )}

      {/* Edit Link */}
      <Link
        to={`/editDocument?tab=edit&docId=${document.id}`}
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
    id: PropTypes.string.isRequired, // Ensure `id` is a string (ObjectId from MongoDB)
    title: PropTypes.string.isRequired,
    description: PropTypes.string, // Optional
  }).isRequired,
};

export default DocumentItem;


// import PropTypes from 'prop-types'; // For prop validation
// import { Link } from 'react-router-dom';

// const DocumentItem = ({ document }) => {
//   return (
//     <div className="mb-4 p-4 border border-gray-300 rounded shadow-sm hover:shadow-md transition-shadow duration-200">
//       {/* Title */}
//       <h3 className="text-xl font-semibold text-gray-800">{document.title}</h3>

//       {/* Description */}
//       {document.description && (
//         <p className="text-gray-600 mt-2">{document.description}</p>
//       )}

//       {/* Edit Link */}
//       <Link
//         to={`/editDocument?tab=edit&docId=${document.id}`}
//         className="text-blue-500 mt-3 inline-block hover:underline"
//       >
//         Edit Document
//       </Link>
//     </div>
//   );
// };

// // PropTypes for validation
// DocumentItem.propTypes = {
//   document: PropTypes.shape({
//     id: PropTypes.string.isRequired, // Ensure `id` is a string (ObjectId from MongoDB)
//     title: PropTypes.string.isRequired,
//     description: PropTypes.string, // Optional
//   }).isRequired,
// };

// export default DocumentItem;
