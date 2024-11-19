import React from 'react';
import { useSelector } from 'react-redux';
import { TextInput, Button } from 'flowbite-react';

const DashProfile = () => {
  const currentUser  = useSelector((state) => state.user.currentUser ); // Adjust this based on your state structure

  console.log(currentUser );

  return (
    <div className="max-w-lg mx-auto p-3 w-full">
      <h1 className="my-7 text-center text-3xl">Profile</h1>

      <form className="flex flex-col gap-2">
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
          />

          <TextInput
            type="text"
            id="email"
            placeholder="Email"
            defaultValue={currentUser  ? currentUser .email : ''}
          />

          <TextInput
            type="text"
            id="password"
            placeholder="Change your Password"
          />

          <Button type="submit" style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
            Submit
          </Button>
        </div>
      </form>
      <div className="text-[#9D8189] flex justify-between mt-3">
        <span>Edit</span>
        <span>Delete</span>
      </div>
    </div>
  );
};

export default DashProfile;