import { useState, useEffect } from 'react';
import { Sidebar } from 'flowbite-react';
import { useSelector } from 'react-redux';
import { HiUser, HiChartPie, HiOutlineUserGroup, HiAnnotation } from 'react-icons/hi';
import { Link, useLocation } from 'react-router-dom';
import { FiEdit } from "react-icons/fi";
import { AiOutlineFileText } from "react-icons/ai";
import { FaBook, FaBookOpen, FaSearch } from "react-icons/fa";
import { MdHelpOutline } from "react-icons/md";
import { BsLightbulb } from "react-icons/bs";
import { FaPenNib } from 'react-icons/fa';

const DashSidebar = () => {
  const { currentUser } = useSelector((state) => state.user);
  const location = useLocation();
  const [tab, setTab] = useState('');


  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');

    if (tabFromUrl) {
      setTab(tabFromUrl);
    }
  }, [location.search]);

  if (!currentUser) {
    return <div>Loading...</div>; // or any other loading component
  }
  

  return (
    <Sidebar style={{ backgroundColor: '#FFCAD4' }} className="w-full p-2">
      <Sidebar.Items >
        <Sidebar.ItemGroup>
          {currentUser.isAdmin && (
            <Link to="/dashboard?tab=dash">
              <Sidebar.Item
                active={tab === 'dash'}
                icon={HiChartPie}
                as="div"
                className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
              >
                Dashboard
              </Sidebar.Item>
            </Link>
          )}

          {currentUser && !currentUser.isAdmin && (
            <div className="my-2">
              <Link to="/dashboard?tab=dashboardUser">
                <Sidebar.Item
                  active={tab === 'dashboardUser'}
                  icon={HiChartPie}
                  as="div"
                  className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  Dashboard
                </Sidebar.Item>
              </Link>
            </div>

          )}

          {currentUser && (
            <div className="my-2">
              <Link to="/dashboard?tab=profile">
                <Sidebar.Item
                  active={tab === 'profile'}
                  icon={HiUser}
                  label={currentUser.isAdmin ? 'Admin' : 'User'}
                  as="div"
                  className="flex items-center gap-2 text-black hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  Profile
                </Sidebar.Item>
              </Link>
            </div>
          )}
          {currentUser && !currentUser.isAdmin && (
            <div className="my-2">
              <Link to="/dashboard?tab=poems">
                <Sidebar.Item
                  active={tab === 'poems'}
                  icon={FiEdit}
                  as="div"
                  className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  My Posts
                </Sidebar.Item>
              </Link>
            </div>

          )}

          {currentUser.isAdmin && (
            <div className="my-2">
              <Link to="/dashboard?tab=users">
                <Sidebar.Item
                  active={tab === 'users'}
                  icon={HiOutlineUserGroup}
                  as="div"
                  className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  All Users
                </Sidebar.Item>
              </Link>
            </div>

          )}


          {currentUser.isAdmin && (
            <>
              <div className="my-2">
                <Link to="/dashboard?tab=allpoems">
                  <Sidebar.Item
                    active={tab === 'allpoems'}
                    icon={FaBookOpen}
                    as="div"
                    className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                  >
                    All Poems
                  </Sidebar.Item>
                </Link>


                <Link to="/dashboard?tab=comments">
                  <Sidebar.Item
                    active={tab === 'comments'}
                    icon={HiAnnotation}
                    as="div"
                    className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                  >
                    All Comments
                  </Sidebar.Item>
                </Link>

                <Link to="/dashboard?tab=genres">
                  <Sidebar.Item
                    active={tab === 'genres'}
                    icon={FaPenNib}
                    as="div"
                    className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                  >
                    All Genres
                  </Sidebar.Item>
                </Link>
              </div>
            </>
          )}


          {currentUser && !currentUser.isAdmin && (
            <div className="my-2">
              <Link to="/dashboard?tab=documents">
                <Sidebar.Item
                  active={tab === 'mydocuments'}
                  icon={AiOutlineFileText}
                  as="div"
                  className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  My Documents
                </Sidebar.Item>
              </Link>
            </div>
          )}
          
          
          {currentUser && !currentUser.isAdmin && (
            <div className="my-2">
              <Link to="/dashboard?tab=dashboardFriends">
                <Sidebar.Item
                  active={tab === 'myfriends'}
                  icon={HiOutlineUserGroup}
                  as="div"
                  className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  My Friends
                </Sidebar.Item>
              </Link>
            </div>
          )}{currentUser && !currentUser.isAdmin && (
            <div className="my-2"> {/* Added margin for gap between items */}
              <Link to="/explore">
                <Sidebar.Item
                  active={tab === 'explore'}
                  icon={FaSearch}
                  as="div"
                  className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  Explore
                </Sidebar.Item>
              </Link>
            </div>
          )}{currentUser && !currentUser.isAdmin && (
            <div className="my-2"> {/* Added margin for gap between items */}
              <Link to="/create-prompt">
                <Sidebar.Item
                  active={tab === 'prompts'}
                  icon={BsLightbulb}
                  as="div"
                  className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  Prompts
                </Sidebar.Item>
              </Link>
            </div>
          )}{currentUser && !currentUser.isAdmin && (
            <div className="my-2"> {/* Added margin for gap between items */}
              <Link to="/dashboard?tab=help">
                <Sidebar.Item
                  active={tab === 'help'}
                  icon={MdHelpOutline}
                  as="div"
                  className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  Help
                </Sidebar.Item>
              </Link>
            </div>
          )}
          
          {currentUser.isAdmin &&(
            <div className="my-2"> {/* Added margin for gap between items */}
              <Link to="/dashboard?tab=allhelp">
                <Sidebar.Item
                  active={tab === 'allhelp'}
                  icon={MdHelpOutline}
                  as="div"
                  className="flex  center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  All Help
                </Sidebar.Item>
              </Link>
            </div>
          )}
          
          
          
        </Sidebar.ItemGroup>
      </Sidebar.Items>
    </Sidebar>
  );
};

export default DashSidebar;

// import { useState, useEffect } from 'react';
// import { Sidebar } from 'flowbite-react';
// import { useSelector } from 'react-redux';
// import { useLocation, Link } from 'react-router-dom';
// import {
//   HiUser, HiChartPie, HiOutlineUserGroup, HiAnnotation
// } from 'react-icons/hi';
// import { FiEdit } from 'react-icons/fi';
// import { AiOutlineFileText } from 'react-icons/ai';
// import { FaBook, FaSearch } from 'react-icons/fa';
// import { MdHelpOutline } from 'react-icons/md';
// import { BsLightbulb } from 'react-icons/bs';
// import { FaPenNib } from 'react-icons/fa';
// import logo from '../images/miragelogotransparent.png';

// const NavigationLinks = ({ currentUser, tab }) => {
//   if (!currentUser) return null;

//   return (
//     <Sidebar.ItemGroup>
//       <Sidebar.Item as={Link} to="/dashboard?tab=profile" icon={HiUser} active={tab === 'profile'}>
//         Profile
//       </Sidebar.Item>

//       {currentUser.isAdmin ? (
//         <>
//           <Sidebar.Item as={Link} to="/dashboard?tab=dash" icon={HiChartPie} active={tab === 'dash'}>
//             Admin Dashboard
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/dashboard?tab=users" icon={HiOutlineUserGroup} active={tab === 'users'}>
//             Manage Users
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/dashboard?tab=allpoems" icon={FaPenNib} active={tab === 'allpoems'}>
//             All Poems
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/dashboard?tab=comments" icon={HiAnnotation} active={tab === 'comments'}>
//             Comments
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/dashboard?tab=genres" icon={FaBook} active={tab === 'genres'}>
//             Genres
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/dashboard?tab=allhelp" icon={MdHelpOutline} active={tab === 'allhelp'}>
//             Admin Help
//           </Sidebar.Item>
//         </>
//       ) : (
//         <>
//           <Sidebar.Item as={Link} to="/dashboard?tab=dashboardUser" icon={HiChartPie} active={tab === 'dashboardUser'}>
//             User Dashboard
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/dashboard?tab=poems" icon={FiEdit} active={tab === 'poems'}>
//             My Posts
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/dashboard?tab=documents" icon={AiOutlineFileText} active={tab === 'documents'}>
//             My Documents
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/dashboard?tab=dashboardFriends" icon={FaBook} active={tab === 'dashboardFriends'}>
//             My Friends
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/explore" icon={FaSearch}>
//             Explore
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/create-prompt" icon={BsLightbulb}>
//             Prompts
//           </Sidebar.Item>
//           <Sidebar.Item as={Link} to="/dashboard?tab=help" icon={MdHelpOutline} active={tab === 'help'}>
//             Help
//           </Sidebar.Item>
//         </>
//       )}
//     </Sidebar.ItemGroup>
//   );
// };

// const DashSidebar = () => {
//   const { currentUser } = useSelector((state) => state.user);
//   const location = useLocation();
//   const [tab, setTab] = useState('');

//   useEffect(() => {
//     const urlParams = new URLSearchParams(location.search);
//     const tabFromUrl = urlParams.get('tab');
//     if (tabFromUrl) {
//       setTab(tabFromUrl);
//     }
//   }, [location.search]);

//   if (!currentUser) {
//     return <div className="text-center text-[#3D3A4B]">Loading...</div>;
//   }

// return (
//   <div className="h-full min-h-screen bg-[#FFCAD4] text-white">
//     <Sidebar className="h-full !bg-[#FFCAD4] text-[#3D3A4B]">
//       {/* Logo at the top */}
//       <div className="flex items-center justify-center">
//         <img
//           src={logo}
//           alt="Mirage Logo"
//           className="w-32 h-auto"
//         />
//       </div>

//       {/* Navigation Links */}
//       <Sidebar.Items>
//         <NavigationLinks currentUser={currentUser} tab={tab} />
//       </Sidebar.Items>
//     </Sidebar>
//   </div>
// );
// };
// export default DashSidebar;