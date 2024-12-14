import React, { useState } from "react";
import { useSelector } from "react-redux";
import { TextInput, Button, Alert, Modal } from "flowbite-react";
import { updateStart, updateSuccess, updateFailure } from "../redux/user/userSlice";
import { deleteStart, deleteSuccess, deleteFailure, signOutSuccess } from "../redux/user/userSlice";
import { useDispatch } from "react-redux";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { useNavigate, Link } from "react-router-dom"; 

const DashProfile = () => {
  const { currentUser, error, loading } = useSelector((state) => state.user );
  const [updateUserSuccess, setUpdateUserSuccess] = useState(null);
  const [updateUserError, setUpdateUserError] = useState(null);
  const [formData, setFormData] = useState({});
  const [showModal, setShowModal] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate(); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdateUserError(null);
    setUpdateUserSuccess(null);

    if (Object.keys(formData).length === 0) {
      setUpdateUserError("No changes made");
      return;
    }

    try {
      dispatch(updateStart());
      const res = await fetch(`/api/user/update/${currentUser ._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        dispatch(updateFailure(data.message));
        setUpdateUserError(data.message);
      } else {
        dispatch(updateSuccess(data));
        setUpdateUserSuccess("Profile Updated Successfully");
      }
    } catch (error) {
      dispatch(updateFailure(error.message));
      setUpdateUserError(error.message);
    }
  };

  const handleDeleteUser  = async () => {
    setShowModal(false);
    try {
      dispatch(deleteStart());
      const res = await fetch(`/api/user/delete/${currentUser ._id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        dispatch(deleteFailure(data.message));
      } else {
        dispatch(deleteSuccess(data));
        navigate('/log-in'); 
      }
    } catch (error) {
      dispatch(deleteFailure(error.message));
    }
  };

  const handleSignOut = async () => {
    try {
      const res = await fetch(`/api/user/signout`, {
        method: "POST",
      });

      const data = await res.json();

      if (!res.ok) {
        console.log(data.message);
      } else {
        dispatch(signOutSuccess());
        navigate('/log-in'); 
      }

    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-3 w-full">
      <h1 className="my-7 text-center text-3xl">Profile</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <div className="w-32 h-32 self-center cursor-pointer shadow-md overflow-hidden rounded-full">
          <img
            src="./images/profile.png"
            alt="profile pic"
            className="w-20 h-20 rounded-full w-full h-full border-8 border-[lightgray] object-cover"
          />
        </div>
        <div className="flex flex-col gap-3 mt-2">
          <TextInput
            type="text"
            id="username"
            placeholder="Username"
            defaultValue={currentUser  ? currentUser .username : ''}
            onChange={handleChange}
          />

          <TextInput
            type="text"
            id="email"
            placeholder="Email"
            defaultValue={currentUser  ? currentUser .email : ''}
            onChange={handleChange}
          />

          <TextInput
            type="text"
            id="password"
            placeholder="Change your Password"
            onChange={handleChange}
          />

          <Button type="submit" style={{ color: 'white', backgroundColor: '#F4ACB7' }}
          disabled={loading}>
           {loading ? "Loading..." : "update" }
          </Button>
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
      </form>
      <div className="text-[#9D818 9D8189] flex justify-between mt-5 mb-2">
        <span className="cursor-pointer" onClick={() => setShowModal(true)}>Delete</span>
        <span className="cursor-pointer" onClick={handleSignOut}>Sign Out</span>
      </div>

      {updateUserSuccess && (
        <Alert color="success">{updateUserSuccess}</Alert>
      )}

      {updateUserError && (
        <Alert color="failure">{updateUserError}</Alert>
      )}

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
              Are you sure You want to delete your Account?
            </h3>
            <div className="flex justify-center gap-4">
              <Button color="gray" onClick={handleDeleteUser }>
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

export default DashProfile;