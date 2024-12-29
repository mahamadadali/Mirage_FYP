// import { Button, Navbar, TextInput, Dropdown, DropdownDivider, Avatar } from 'flowbite-react'
// import React from 'react'
// import { Link, useLocation} from 'react-router-dom'
// import{ AiOutlineSearch } from 'react-icons/ai'
// import { FaUser } from 'react-icons/fa';
// import { useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from 'react-redux';
// import { signOutSuccess } from '../redux/user/userSlice.js';



// const Header = () => {


//     const path = useLocation().pathname;
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const { currentUser } = useSelector(state => state.user);

//     const handleSignOut = async () => {
//         try {
//           const res = await fetch(`/api/user/signout`, {
//             method: "POST",
//           });
    
//           const data = await res.json();
    
//           if (!res.ok) {
//             console.log(data.message);
//           } else {
//             dispatch(signOutSuccess());
//             navigate('/log-in'); 
//           }
    
//         } catch (error) {
//           console.log(error.message);
//         }
//       };

//   return (
//     <div  >
//     <Navbar className="border-b-2 p-3 flex items-center justify-between"
// style={{ backgroundColor: '#9D8189' }}>
//         <Link
//             to="/"
//             className="self-center whitespace-nowrap text-sm sm:text-xl font-semibold dark:text-white"
            
//         >
//             <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
//                 MIRAGE
//             </span>
//         </Link>


//          <div className="flex gap-4 md:order-2">
//             {/* <Button className="w-12 h-10 hidden sm:inline" 
//             color="gray" 
//             pill
//             >
//                 <FaMoon />
//             </Button> */}

//             { currentUser ? (
//                 <Dropdown
//                     FaUser={false}
//                     inline
//                     label={
//                         <Avatar alt = "user" img={currentUser.profilePicture} 
                       
//                     />
//                     }
//                      >

//                      <Dropdown.Header>
//                         <span className="block text-sm">@{currentUser.username}</span>
//                         <span className="block text-sm font-medium truncate">{currentUser.email}</span>
//                      </Dropdown.Header>
//                      <Link to={"/dashboard?tab=profile"}>
//                      <Dropdown.Item >Profile</Dropdown.Item>
//                      </Link>
//                      <DropdownDivider />
//                      <Dropdown.Item onClick={handleSignOut}>Sign Out</Dropdown.Item>
//                 </Dropdown>

//             ): (

//                 <Link to="/log-in">
//                 <Button className="text-[#F4ACB7]  font-bold py-2 px-4 border-b-2 border-[#FFCAD4] hover:bg-[#F4ACB7] hover:text-white transition duration-300">
           
//                  Log In
       
//                </Button>
//                </Link>
//             )}

//         </div>
// {/*}

//         <Navbar.Collapse >
//             <Navbar.Link active = {path == "/"} as={"div"}>
//                 <Link to="/">Home</Link>
//             </Navbar.Link>

//             <Navbar.Link>
//                 <Link to="/about"> About</Link>
//             </Navbar.Link>
//         </Navbar.Collapse>
//         {*/}

//        </Navbar>
//         </div>
        
//   )
  
// }

// export default Header
import { Button, Navbar, TextInput, Dropdown, DropdownDivider, Avatar } from 'flowbite-react';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AiOutlineSearch, AiOutlineBell } from 'react-icons/ai'; // Added AiOutlineBell
import { FaUser } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import { signOutSuccess } from '../redux/user/userSlice.js';
import { BiBell } from 'react-icons/bi';

const Header = () => {
  const path = useLocation().pathname;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useSelector(state => state.user);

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
    <div>
      <Navbar
        className="border-b-2 p-3 flex items-center justify-between"
        style={{ backgroundColor: '#9D8189' }}
      >
        <Link
          to="/"
          className="self-center whitespace-nowrap text-sm sm:text-xl font-semibold dark:text-white"
        >
          <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
            MIRAGE
          </span>
        </Link>

        <div className="flex gap-4 md:order-2">
          {/* Notification Bell */}
          <button className="text-white text-xl relative">
            <BiBell/>
            {/* Badge for notifications */}
            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1 py-0.5 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
              10000
            </span>
          </button>

          {currentUser ? (
            <Dropdown
              FaUser={false}
              inline
              label={
                <Avatar
                  alt="user"
                  img={currentUser.profilePicture}
                />
              }
            >
              <Dropdown.Header>
                <span className="block text-sm">@{currentUser.username}</span>
                <span className="block text-sm font-medium truncate">{currentUser.email}</span>
              </Dropdown.Header>
              <Link to={"/dashboard?tab=profile"}>
                <Dropdown.Item>Profile</Dropdown.Item>
              </Link>
              <DropdownDivider />
              <Dropdown.Item onClick={handleSignOut}>Sign Out</Dropdown.Item>
            </Dropdown>
          ) : (
            <Link to="/log-in">
              <Button className="text-[#F4ACB7]  font-bold py-2 px-4 border-b-2 border-[#FFCAD4] hover:bg-[#F4ACB7] hover:text-white transition duration-300">
                Log In
              </Button>
            </Link>
          )}
        </div>
      </Navbar>
    </div>
  );
};

export default Header;
