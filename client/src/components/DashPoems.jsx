import { Table, Modal, Button } from 'flowbite-react';
import React, { useEffect, useState } from 'react';
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { MdPadding } from 'react-icons/md';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const DashPoems = () => {
  const { currentUser } = useSelector((state) => state.user);
  const [userPoems, setUserPoems] = useState([]);
  const [showMore, setShowMore] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [PoemIdToDelete, setPoemIdToDelete] = useState("");

  useEffect(() => {
    const fetchPoems = async () => {
      try {
        const res = await fetch(`/api/poem/getpoems?userId=${currentUser?._id}`);
        const data = await res.json();

        if (res.ok) {
          setUserPoems(data.poems);
          if (data.poems.length < 9) {
            setShowMore(false);
          }
        }
      } catch (error) {
        console.log(error.message);
      }
    };
    if (currentUser) {
      fetchPoems();
    }
  }, [currentUser]);

  const handleShowMore = async () => {
    const startIndex = userPoems.length;

    try {
      const res = await fetch(`/api/poem/getpoems?userId=${currentUser._id}&startIndex=${startIndex}`);
      const data = await res.json();

      if (res.ok) {
        setUserPoems((prev) => [...prev, ...data.poems]);
        if (data.poems.length < 9) {
          setShowMore(false);
        }
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleDeletePoem = async () => {
    setShowModal(false);

    try {
      const res = await fetch(`/api/poem/deletepoem/${PoemIdToDelete}/${currentUser._id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        console.log(data.message);
      } else {
        setUserPoems((prev) =>
          prev.filter((poem) => poem._id !== PoemIdToDelete)
        );
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  // Function to get the first two lines of the poem content
  const getPreviewContent = (content) => {
    const sanitizedContent = content.replace(/<[^>]*>/g, ''); // Remove HTML tags
    const lines = sanitizedContent.replace(/\r?\n|\r/g, '\n').trim().split('\n'); // Normalize line breaks
    return lines.slice(0, 2).join('\n'); // Get the first two lines
  };

  return (
    <div className='table-auto overflow-x-scroll md:mx-auto p-5 scrollbar scrollbar-track-slate-100 scrollbar'>
      {/*  */}
      <div>
      {currentUser  && !currentUser.isAdmin && ( // Check if the user is logged in and not an admin
              <Link to="/create-poem">
                <Button 
                  type="button" 
                  style={{ 
                    color: 'white', 
                    backgroundColor: '#F4ACB7', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    width: '100%' 
                  }}
                >
                  Create a Poem
                </Button>
              </Link>
            )}
          </div>
          {/*  */}
          <br />
      {currentUser && userPoems.length > 0 ? (
        <>
          <Table>
            <Table.Head>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Date Updated</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Post Title</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Genre</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Delete</Table.HeadCell>
              {/* <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
                <span> Edit</span>
              </Table.HeadCell> */}
            </Table.Head>

            {userPoems.map((poem) => (
              <Table.Body className='divide-y' key={poem._id}>
                <Table.Row className='bg-white dark:border-gray-700'>
                  <Table.Cell>
                    {new Date(poem.updatedAt).toLocaleDateString()}
                  </Table.Cell>

                  <Table.Cell>
                    <Link to={`/poem/${poem.slug}`} className="text-lg font-semibold hover:text-blue-500">
                      {poem.title}
                    </Link>

                  
                  </Table.Cell>

                  <Table.Cell>
                    {poem.genres}
                  </Table.Cell>

                  <Table.Cell>
                    <span
                      onClick={() => {
                        setShowModal(true);
                        setPoemIdToDelete(poem._id);
                      }}
                      className='font-medium text-red-500 hover:underline cursor-pointer'>
                      Delete
                    </span>
                  </Table.Cell>

                  {/* <Table.Cell>
                    <Link to={`/update-poem/${poem._id}`}>
                      <span className='font-medium text-teal-500 hover:underline cursor-pointer'>Edit</span>
                    </Link>
                  </Table.Cell> */}
                </Table.Row>
              </Table.Body>
            ))}
          </Table>

          {showMore && (
            <button className='w-full text-teal-500 self-center text-sm py-7' onClick={handleShowMore}>
              Show More
            </button>
          )}

        </>
      ) : (<p>You have not created any poems yet</p>)}

      <Modal
        show={showModal}
        onClose={() => setShowModal(false)}
        popup
        size="md"
      >
        <Modal.Header />
        <Modal.Body>
          <div className="text-center">
            <HiOutlineExclamationCircle className="h-14 w-14 text-gray-400 dark:text-gray-200 mb-4 mx-auto" />
            <h3 className="mb-5 text-lg text-gray-500 dark:text-gray-400">
              Are you sure You want to delete this Poem?
            </h3>
            <div className="flex justify-center gap-4">
              <Button color="gray" onClick={handleDeletePoem}>
                Yes I'm Sure
              </Button>
              <Button color="gray" onClick={() => setShowModal(false)}>
                No, cancel
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default DashPoems;
