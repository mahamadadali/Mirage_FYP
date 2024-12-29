import React from 'react';

const CollaborationTable = ({ documents, handleSendCollaborationRequest }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Username</th>
          <th>Prompt</th>
          <th>Action</th> {/* New column header for actions */}
        </tr>
      </thead>
      <tbody>
        {documents.map((document) => (
          <tr key={document._id}>
            <td>{document.username}</td>
            <td>{document.prompt}</td>
            <td>
              {/* Send Request button for each document */}
              <button
                onClick={() => handleSendCollaborationRequest(document._id)}
                className="send-request-btn"
              >
                Send Request
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CollaborationTable;
