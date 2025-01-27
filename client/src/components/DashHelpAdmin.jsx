import { useEffect, useState } from "react";
import { Button, Table, Spinner } from "flowbite-react";

const DashHelpAdmin = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/get-all`); // unauthorized error
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch complaints.");
      }

      setComplaints(data.complaints);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/help/resolve/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update complaint status.");
      }

      // Update the complaint status in the UI
      setComplaints((prev) =>
        prev.map((complaint) =>
          complaint._id === id ? { ...complaint, status: "resolved" } : complaint
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen mt-20">
      <div className="p-4 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6"
        style={{ color: '#9D8189' }}>Admin Help Dashboard</h1>

        {loading && (
          <div className="text-center">
            <Spinner size="lg" />
          </div>
        )}

        {error && <p className="text-red-500 text-center">{error}</p>}

        {!loading && complaints.length === 0 && (
          <p className="text-gray-500 text-center">No complaints found.</p>
        )}

        {complaints.length > 0 && (
          <Table className="mt-4">
            <Table.Head>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Email</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Complaint</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Actions</Table.HeadCell>
            </Table.Head>
            <Table.Body>
              {complaints.map((complaint) => (
                <Table.Row key={complaint._id}>
                  <Table.Cell>{complaint.email}</Table.Cell>
                  <Table.Cell>{complaint.message}</Table.Cell>
                  <Table.Cell>
                    
                    <Button
                      size="xs"
                      onClick={() => handleResolve(complaint._id)}
                      disabled={complaint.status === "resolved"}
                      style={{
                        borderColor: '#F4ACB7',
                        backgroundColor: complaint.status === "resolved" ? '#F4ACB7' : 'transparent',
                        color: complaint.status === "resolved" ? 'white' : '#3D3A4B',
                        cursor: complaint.status === "resolved" ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {complaint.status === "resolved" ? "Resolved" : "Pending"}
                    </Button>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        )}
      </div>
    </div>
  );
};

export default DashHelpAdmin;
