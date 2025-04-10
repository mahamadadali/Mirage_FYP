import { Table, Modal, Button, TextInput, Label } from 'flowbite-react';
import React, { useEffect, useState } from 'react';
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { useSelector } from 'react-redux';

const DashGenres = () => {
    const { currentUser } = useSelector((state) => state.user);
    const [genres, setGenres] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [genreIdToDelete, setGenreIdToDelete] = useState("");
    const [newGenre, setNewGenre] = useState({ genre: "", description: "", gradient: "#ffffff" });

    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const res = await fetch(`/api/genres/getGenres`);
                const data = await res.json();

                if (res.ok) {
                    setGenres(data);
                }
            } catch (error) {
                console.log(error.message);
            }
        };
        fetchGenres();
    }, []);

    const handleDeleteGenre = async () => {
        try {
            const res = await fetch(`/api/genres/deleteGenre/${genreIdToDelete}`, {
                method: "DELETE",
            });

            if (res.ok) {
                setGenres((prev) => prev.filter((genre) => genre._id !== genreIdToDelete));
                setShowModal(false);
            } else {
                console.log("Error deleting genre");
            }
        } catch (error) {
            console.log(error.message);
        }
    };

    const handleAddGenre = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("/api/genres/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newGenre),
            });

            const data = await res.json();
            if (res.ok) {
                setGenres((prev) => [data, ...prev]);
                setNewGenre({ genre: "", description: "" });
            } else {
                console.log(data.message);
            }
        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <div className="p-5">
            <h1 className="text-3xl font-bold text-center mb-6" style={{ color: '#9D8189' }}>Genres Management</h1>

            {/* Add Genre Form */}
            <form onSubmit={handleAddGenre} className="mb-6 flex flex-col space-y-4">
                <div>
                    <Label htmlFor="genre" value="Genre Name" />
                    <TextInput
                        id="genre"
                        value={newGenre.genre}
                        onChange={(e) => setNewGenre({ ...newGenre, genre: e.target.value })}
                        required
                    />
                </div>
                <div>
                    <Label htmlFor="description" value="Description" />
                    <TextInput
                        id="description"
                        value={newGenre.description}
                        onChange={(e) => setNewGenre({ ...newGenre, description: e.target.value })}
                        required
                    />
                </div>
                <div>
                <Label htmlFor="gradient" value="Gradient Color (Hex)" /> 
                <div className="flex items-center gap-2">
                    <TextInput
                        id="gradient"
                        type="text"
                        value={newGenre.gradient}
                        onChange={(e) => setNewGenre({ ...newGenre, gradient: e.target.value })}
                        required
                    />
                    <input
                        type="color"
                        value={newGenre.gradient}
                        onChange={(e) => setNewGenre({ ...newGenre, gradient: e.target.value })}
                        className="w-10 h-10 border rounded"
                        title="Pick a gradient hex color"
                    />
                </div>
                </div>
                <Button type="submit" style={{ backgroundColor: "#F4ACB7", color: "white" }} >
                    Add Genre
                </Button>

            </form>

            {/* Genre Table */}
            {genres.length > 0 ? (
                <Table hoverable className="shadow-md">
                    <Table.Head>
                        <Table.HeadCell>Genre Name</Table.HeadCell>
                        <Table.HeadCell>Description</Table.HeadCell>
                        <Table.HeadCell>Delete</Table.HeadCell>
                    </Table.Head>
                    {genres.map((genre) => (
                        <Table.Body className="divide-y" key={genre._id}>
                            <Table.Row className="bg-white dark:border-gray-700">
                                <Table.Cell>{genre.genre}</Table.Cell>
                                <Table.Cell>{genre.description}</Table.Cell>
                                <Table.Cell>
                                <div className="w-6 h-6 rounded-full" style={{ backgroundColor: genre.gradient }} title={genre.gradient}></div>
                                </Table.Cell>
                                <Table.Cell>
                                    <span
                                        onClick={() => {
                                            setShowModal(true);
                                            setGenreIdToDelete(genre._id);
                                        }}
                                        className="font-medium text-red-500 hover:underline cursor-pointer">
                                        Delete
                                    </span>
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    ))}
                </Table>
            ) : (
                <p>No Genres Available</p>
            )}

            {/* Delete Confirmation Modal */}
            <Modal show={showModal} onClose={() => setShowModal(false)} popup size="md">
                <Modal.Header />
                <Modal.Body>
                    <div className="text-center">
                        <HiOutlineExclamationCircle className="h-14 w-14 text-gray-400 dark:text-gray-200 mb-4 mx-auto" />
                        <h3 className="mb-5 text-lg text-gray-500 dark:text-gray-400">
                            Are you sure you want to delete this Genre?
                        </h3>
                        <div className="flex justify-center gap-4">
                            <Button color="gray" onClick={handleDeleteGenre}>
                                Yes, I'm Sure
                            </Button>
                            <Button color="gray" onClick={() => setShowModal(false)}>
                                No, Cancel
                            </Button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default DashGenres;
