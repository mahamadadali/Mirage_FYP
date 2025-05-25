import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Button, Table, Alert, Spinner } from 'flowbite-react';
import { fetchUserComplaintsStart, fetchUserComplaintsSuccess, fetchUserComplaintsFailure } from "../redux/help/helpSlice.js";

const DashHelp = () => {
  const [complaints, setComplaints] = useState([]);
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.help);

  const fetchComplaints = async () => {
    dispatch(fetchUserComplaintsStart());

    try {
      const res = await fetch("http://localhost:3000/api/user-complaints", {
        method: "GET",
        credentials: "include", 
      });

      const data = await res.json();

      if (res.ok) {
        setComplaints(data.complaints);
        dispatch(fetchUserComplaintsSuccess());
      } else {
        dispatch(fetchUserComplaintsFailure(data.message || "Failed to fetch complaints"));
      }
    } catch (error) {
      dispatch(fetchUserComplaintsFailure(error.message || "Something went wrong"));
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

//   return (
//     <div className="min-h-screen mt-20 p-6">
//       <div className="max-w-4xl mx-auto">
//         <div className="flex justify-between items-center mb-4">
//         <h1 className="text-3xl font-bold text-center mb-6"
//         style={{ color: '#9D8189' }}>Help</h1>
//           <Link to="/help">
//             <Button style={{ backgroundColor: '#F4ACB7' }} className="hover:bg-[#913247] text-white">
//               Get Help
//             </Button>
//           </Link>
//         </div>

//         {loading ? (
//           <div className="flex justify-center">
//             <Spinner size="lg" />
//           </div>
//         ) : error ? (
//           <Alert color="failure">{error}</Alert>
//         ) : complaints.length === 0 ? (
//           <p className="text-gray-600">No complaints found.</p>
//         ) : (
//           <Table hoverable={true}>
//             <Table.Head>
//               <Table.HeadCell>Date</Table.HeadCell>
//               <Table.HeadCell>Complaint</Table.HeadCell>
//               <Table.HeadCell>Status</Table.HeadCell>
//             </Table.Head>
//             <Table.Body>
//               {complaints.map((complaint) => (
//                 <Table.Row key={complaint._id}>
//                   <Table.Cell>{new Date(complaint.createdAt).toLocaleDateString()}</Table.Cell>
//                   <Table.Cell>{complaint.message}</Table.Cell>
//                   <Table.Cell>{complaint.status}</Table.Cell>
//                 </Table.Row>
//               ))}
//             </Table.Body>
//           </Table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DashHelp;
return (
  <div className="w-full">
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold text-center mb-6" style={{ color: '#9D8189' }}>
          Help
        </h1>
        <Link to="/help">
          <Button
            style={{ backgroundColor: '#F4ACB7' }}
            className="hover:bg-[#913247] text-white"
          >
            Get Help
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center">
          <Spinner size="lg" />
        </div>
      ) : error ? (
        <Alert color="failure">{error}</Alert>
      ) : complaints.length === 0 ? (
        <p className="text-gray-600">No complaints found.</p>
      ) : (
        <Table hoverable={true}>
          <Table.Head>
            <Table.HeadCell>Date</Table.HeadCell>
            <Table.HeadCell>Complaint</Table.HeadCell>
            <Table.HeadCell>Status</Table.HeadCell>
          </Table.Head>
          <Table.Body>
            {complaints.map((complaint) => (
              <Table.Row key={complaint._id}>
                <Table.Cell>{new Date(complaint.createdAt).toLocaleDateString()}</Table.Cell>
                <Table.Cell>{complaint.message}</Table.Cell>
                <Table.Cell>{complaint.status}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      )}
    </div>
  </div>
);
};

export default DashHelp;
