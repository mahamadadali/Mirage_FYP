import React, { useEffect, useState } from "react";
import { Button } from "flowbite-react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { IoIosArrowBack } from 'react-icons/io'; 
import { useNavigate } from 'react-router-dom';

const SettingsPage = () => {
  const { documentId } = useParams();
  const [collaborators, setCollaborators] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const { currentUser } = useSelector((state) => state.user);
  const navigate = useNavigate(); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch collaborators and pending requests
  useEffect(() => {
    if (!documentId) {
      setLoading(false);
      return;
    }

    const fetchCollaborators = async () => {
      try {
        const res = await fetch(`/api/document/getcollaborators/${documentId}`);
        const data = await res.json();
        if (!res.ok) {
          setError(data.message || "Failed to fetch collaborators");
          return;
        }
        setCollaborators(data.collaborators);
      } catch (error) {
        setError("Failed to fetch collaborators");
      }
    };

    const fetchPendingRequests = async () => {
      try {
        const res = await fetch(`/api/notifications/getPendingRequests/${documentId}`);
        const data = await res.json();
        if (!res.ok) {
          setError(data.message || "Failed to fetch pending requests");
          return;
        }
        setPendingRequests(data.pendingRequests);
      } catch (error) {
        setError("Failed to fetch pending requests");
      }
    };

    fetchCollaborators();
    fetchPendingRequests();
    setLoading(false);
  }, [documentId]);

  const handleAddCollaborator = async (senderId) => {
    try {
      const res = await fetch(`/api/document/addCollaborator/${documentId}/${senderId}`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Failed to add collaborator");
        return;
      }
      setCollaborators((prev) => [...prev, data.newCollaborator]);
      setPendingRequests((prev) => prev.filter((req) => req.senderId !== senderId));
      alert("Collaborator added successfully");
    } catch (error) {
      alert("Error adding collaborator");
    }
  };

  const handleRemoveCollaborator = async (collaboratorId) => {
        try {
          console.log("Removing collaborator with ID:", collaboratorId); // Debugging
    
          const res = await fetch(`/api/document/removeCollaborator/${documentId}/${collaboratorId}`, {
            method: "DELETE",
          });
          console.log("Remove Collaborator Response:", res);
    
          const data = await res.json();
          console.log("Remove Collaborator Data:", data);
    
          if (!res.ok) {
            alert(data.message || "Failed to remove collaborator");
            return;
          }
    
          // Update collaborators list
          setCollaborators((prevCollaborators) =>
            prevCollaborators.filter((c) => c._id !== collaboratorId)
          );
          alert("Collaborator removed successfully");
        } catch (error) {
          console.error("Error removing collaborator:", error);
          alert("Error removing collaborator");
        }
      };

      const handleBack = () => {
        navigate(-1); // Navigates to the previous page
      };
    

  return (
    <div className="p-3 max-w-3xl mx-auto min-h-screen">
              {/* Back button */}
              <div className="mb-4">
                <button
                  onClick={handleBack}
                  className="flex items-center text-[#3D3A4B] text-s"
                >
                  <IoIosArrowBack className="mr-2" />
                  Back
                </button>
              </div>
      <h1 className="text-center text-3xl my-7 font-bold" style={{ color: "#9D8189" }}>
        Settings - Collaborators
      </h1>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <>
          {/* Collaborators Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-collapse">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left border-b">Username</th>
                  <th className="px-4 py-2 text-left border-b">Email</th>
                  <th className="px-4 py-2 text-left border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {collaborators.map((collaborator) => (
                  <tr key={collaborator._id}>
                    <td className="px-4 py-2">{collaborator.username}</td>
                    <td className="px-4 py-2">{collaborator.email}</td>
                    <td className="px-4 py-2">
                      <Button
                        onClick={() => handleRemoveCollaborator(collaborator._id)}
                        style={{
                          backgroundColor: "#F4ACB7",
                          color: "#fff",
                          padding: "8px 20px",
                        }}
                      >
                        Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pending Requests Table */}
          <h2 className="text-xl font-bold mt-7">Add Collaborators</h2>
          {pendingRequests.length === 0 ? (
            <p>No pending collaboration requests</p>
          ) : (
            <div className="overflow-x-auto mt-3">
              <table className="min-w-full table-auto border-collapse">
                <thead>
                  <tr>
                    <th className="px-4 py-2 text-left border-b">Username</th>
                    <th className="px-4 py-2 text-left border-b">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingRequests.map((request) => (
                    <tr key={request.senderId}>
                      <td className="px-4 py-2">{request.senderUsername}</td>
                      <td className="px-4 py-2">
                        <Button
                          onClick={() => handleAddCollaborator(request.senderId)}
                          style={{
                            backgroundColor: "#F4ACB7", // Green background for add
                            color: "#fff",
                            padding: "8px 20px",
                          }}
                        >
                          Add as Collaborator
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SettingsPage;
