import { Table, Modal, Button } from 'flowbite-react';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { HiOutlineExclamationCircle } from 'react-icons/hi';

const DashPoemsAdmin = () => {
    const { currentUser  } = useSelector((state) => state.user);
    const [poems, setPoems] = useState([]);
    const [showMore, setShowMore] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [poemIdToDelete, setPoemIdToDelete] = useState("");

    useEffect(() => {
        const fetchPoems = async () => {
            try {
                const res = await fetch(`/api/poem/getpoems`);
                const data = await res.json();

                if (res.ok) {
                    setPoems(data.poems);
                    if (data.poems.length < 9) {
                        setShowMore(false);
                    }
                }
            } catch (error) {
                console.log(error.message);
            }
        };
        if (currentUser .isAdmin) {
            fetchPoems();
        }
    }, [currentUser ]);

    const handleShowMore = async () => {
        const startIndex = poems.length;

        try {
            const res = await fetch(`/api/poem/getpoems?startIndex=${startIndex}`);
            const data = await res.json();

            if (res.ok) {
                setPoems((prev) => [...prev, ...data.poems]);
                if (data.poems.length < 9) {
                    setShowMore(false);
                }
            }
        } catch (error) {
            console.log(error.message);
        }
    };

    const handleDeletePoem = async () => {
        try {
            
            const userId = currentUser .id; // Replace with the actual way to access the user ID
    
            const res = await fetch(`/api/poem/deletepoem/${poemIdToDelete}/${userId}`, {
                method: "DELETE",
            });
    
            const data = await res.json();
            if (res.ok) {
                setPoems((prev) => prev.filter((poem) => poem._id !== poemIdToDelete));
                setShowModal(false);
            } else {
                console.log(data.message);
            }
        } catch (error) {
            console.log(error.message);
        }
    };
    return (
        <div className='table-auto overflow-x-scroll md:mx-auto p-5 scrollbar scrollbar-track-slate-100 scrollbar'>
            {currentUser .isAdmin && poems.length > 0 ? (
                <>
                    <Table hoverable className="shadow-md">
                        <Table.Head>
                            <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Date Created</Table.HeadCell>
                            <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Title</Table.HeadCell>
                            <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>User Id</Table.HeadCell>
                            <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Delete</Table.HeadCell>
                        </Table.Head>

                        {poems.map((poem) => (
                            <Table.Body className='divide-y' key={poem._id}>
                                <Table.Row className='bg-white dark:border-gray-700 '>
                                    <Table.Cell>
                                        {new Date(poem.createdAt).toLocaleDateString()}
                                    </Table.Cell>

                                    <Table.Cell>
                                        {poem.title}
                                    </Table.Cell>

                                    <Table.Cell>
                                        {poem.userId} 
                                    </Table.Cell>

                                    <Table.Cell>
                                        <span 
                                            onClick={() => {
                                                setShowModal(true);
                                                setPoemIdToDelete(poem._id);
                                            }}
                                            className='font-medium text-red-500 hover:underline cursor-pointer' >
                                            Delete
                                        </span>
                                    </Table.Cell>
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
            ) : (<p>No poems available</p>)}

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
                            Are you sure you want to delete this poem?
                        </h3>
                        <div className="flex justify-center gap-4">
                            <Button color="gray" onClick={handleDeletePoem}>
                                Yes, I'm Sure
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

export default DashPoemsAdmin;
