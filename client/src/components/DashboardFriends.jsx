import { useEffect, useState } from "react";
import { FaUser, FaUserPlus, FaUserFriends, FaUserCheck } from "react-icons/fa";

const DashFriends = () => {
    const [users, setUsers] = useState([]); // Users for recommendations
    const [recommendations, setRecommendations] = useState([]);
    const [friendRequests, setFriendRequests] = useState([]); // Friend requests
    const [friends, setFriends] = useState([]); // Current friends
    const [loading, setLoading] = useState(true); // Loading state
    const [error, setError] = useState(null); // Error state

    const currentUser = JSON.parse(localStorage.getItem("user")); // Get logged-in user

    useEffect(() => {
        fetchUsers();
        fetchFriendRequests();
        fetchFriends();
    }, []);

    // Fetch all non-admin users (excluding current user)
    const fetchUsers = async () => {
        try {
          setLoading(true);
          const res = await fetch(`http://localhost:3000/api/user/recommendations`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
          });
      
          const data = await res.json();
          console.log("Fetched recommendations:", data); // Log the recommendations
      
          if (res.ok) {
            // Update the recommendations state
            setRecommendations(data); // Change setUsers to setRecommendations
          } else {
            console.log("Error fetching recommendations:", data);
          }
        } catch (error) {
          console.error("Fetch error:", error);
        } finally {
          setLoading(false);
        }
      };
      
      
    // Fetch friend requests for the logged-in user
    const fetchFriendRequests = async () => {
        try {
            const res = await fetch(`http://localhost:3000/api/friend/requests`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`,
                },
                credentials: "include",
            });

            const data = await res.json();
            if (res.ok) {
                setFriendRequests(data);
            } else {
                throw new Error(data.message || "Failed to fetch friend requests");
            }
        } catch (error) {
            setError(error.message);
        }
    };

    // Fetch friends for the logged-in user
    const fetchFriends = async () => {
        try {
            const res = await fetch(`http://localhost:3000/api/friends/friends`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`,
                },
                credentials: "include",
            });

            const data = await res.json();
            if (res.ok) {
                setFriends(data);

                // Remove friends from Recommendations list
                setRecommendations(prevRecs => prevRecs.filter(user => !data.some(friend => friend._id === user._id)));

            } else {
                throw new Error(data.message || "Failed to fetch friends");
            }
        } catch (error) {
            setError(error.message);
        }
    };

    // Send friend request function
    const sendFriendRequest = async (receiverId) => {
        try {
            const res = await fetch(`http://localhost:3000/api/friend/request/send`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({ receiverId }),
                credentials: "include",
            });

            const data = await res.json();
            if (res.ok) {
                alert("Friend request sent!");
                
                // Remove user from recommendations immediately after sending the request
                setUsers(prevUsers => prevUsers.filter(user => user._id !== receiverId));
    
                fetchFriendRequests(); // Refresh friend requests
            } else {
                throw new Error(data.message || "Failed to send request");
            }
        } catch (error) {
            alert(error.message);
        }
    };

    // Accept friend request
    const acceptFriendRequest = async (requestId) => {
        try {
            const res = await fetch(`http://localhost:3000/api/friend/requests/accept`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({ requestId }),
                credentials: "include",
            });

            const data = await res.json();
            if (res.ok) {
                alert("Friend request accepted!");
                fetchFriendRequests();
            } else {
                throw new Error(data.message || "Failed to accept request");
            }
        } catch (error) {
            alert(error.message);
        }
    };

    // Reject friend request
    const rejectFriendRequest = async (requestId) => {
        try {
            const res = await fetch(`http://localhost:3000/api/friend/requests/reject`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({ requestId }),
                credentials: "include",
            });

            const data = await res.json();
            if (res.ok) {
                alert("Friend request rejected!");
                fetchFriendRequests();
                fetchUsers(); // Refresh users list
            } else {
                throw new Error(data.message || "Failed to reject request");
            }
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold text-center mb-6" style={{ color: "#9D8189" }}>
                Friends Dashboard
            </h1>

            <div className="grid grid-cols-3 gap-4">
                {/* Friends Column */}
                <div className="border rounded-lg p-4 shadow-md bg-white">
                    <h2 className="text-xl font-semibold mb-4 flex items-center text-white p-3 rounded-t-lg" style={{ backgroundColor: "#F4ACB7" }}>
                        <FaUser className="mr-2" /> Friends
                    </h2>
                    {friends.length > 0 ? (
                        friends.map((friend) => (
                            <div key={friend._id} className="friend-card">
                                <p>{friend.username}</p>
                            </div>
                        ))
                    ) : (
                        <p>No friends yet.</p>
                    )}
                </div>

                {/* Friend Requests Column */}
                <div className="border rounded-lg p-4 shadow-md bg-white">
                    <h2 className="text-xl font-semibold mb-4 flex items-center text-white p-3 rounded-t-lg" style={{ backgroundColor: "#F4ACB7" }}>
                        <FaUserCheck className="mr-2" /> Friend Requests
                    </h2>
                    <div className="p-3">
                        {friendRequests.length > 0 ? (
                            <ul className="space-y-3">
                                {friendRequests.map((request) => (
                                    <li key={request._id} className="flex justify-between items-center bg-white p-3 rounded-lg shadow-md">
                                        <span className="text-gray-800 font-medium">{request.senderId.username}</span>
                                        <div>
                                            <button 
                                                className="px-3 py-1 text-white font-medium rounded-md mr-2"
                                                style={{ backgroundColor: "#A8E6CF" }} 
                                                onClick={() => acceptFriendRequest(request._id)}
                                            >
                                                Accept
                                            </button>
                                            <button 
                                                className="px-3 py-1 text-white font-medium rounded-md"
                                                style={{ backgroundColor: "#FF8B94" }} 
                                                onClick={() => rejectFriendRequest(request._id)}
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-700">No pending requests.</p>
                        )}
                    </div>
                </div>

           {/* Recommendations Column */}
<div className="border rounded-lg p-4 shadow-md bg-white">
  <h2 className="text-xl font-semibold mb-4 flex items-center text-white p-3 rounded-t-lg" style={{ backgroundColor: "#F4ACB7" }}>
    <FaUserFriends className="mr-2" /> Recommendations
  </h2>
  {recommendations.length > 0 ? (
    <ul className="space-y-3">
      {recommendations.map((user) => (
        <li key={user._id} className="flex justify-between items-center bg-white p-3 rounded-lg shadow-md">
          <span className="text-gray-800 font-medium">{user.username}</span>
          <button 
            className="px-3 py-1 text-white font-medium rounded-md"
            style={{ backgroundColor: "#F4ACB7" }} 
            onClick={() => sendFriendRequest(user._id)}
          >
            Send Request
          </button>
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-gray-700">No recommendations available.</p>
  )}
</div>

            </div>
        </div>
    );
};

export default DashFriends;
