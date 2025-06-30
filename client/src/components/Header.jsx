import { Button, Navbar, TextInput, Dropdown, DropdownDivider, Avatar } from 'flowbite-react';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AiOutlineSearch } from 'react-icons/ai'
import { FaUserCircle } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import { signOutSuccess } from '../redux/user/userSlice.js';
import { BiBell } from 'react-icons/bi';
import { useState, useEffect } from 'react';
import { HiOutlineUser } from "react-icons/hi";
import miragelogotransparent from '../images/miragelogotransparent.png';



const NotificationDropdown = ({ notifications, onSeeAllClick }) => {
  return (
    <div className="absolute right-0 mt-2 w-72 bg-white shadow-lg rounded-md z-50" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="p-4">
        <h3 className="text-lg font-semibold" style={{ color: '#3D3A4B' }}>Notifications</h3>
        {notifications.length === 0 ? (
          <p className="text-sm mt-2" style={{ color: '#3D3A4B' }}>No new notifications</p>
        ) : (
          notifications.map((notif) => (
            <div key={notif._id} className="py-2 border-b last:border-b-0" style={{ borderColor: '#9D8189' }}>
              <p style={{ color: '#3D3A4B' }}>{notif.notification}</p>
              {notif.message && <small style={{ color: '#9D8189' }}>{notif.message}</small>}
            </div>
          ))
        )}
        {notifications.length > 0 && (
          <button 
            onClick={onSeeAllClick} 
            className="block w-full text-center mt-4 py-2 text-sm font-semibold rounded-md"
            style={{ backgroundColor: '#FFCAD4', color: '#3D3A4B' }}
          >
            See All
          </button>
        )}
      </div>
    </div>
  );
};

const Header = () => {
  const path = useLocation().pathname;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useSelector(state => state.user);
  const [notificationCount, setNotificationCount] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');


  console.log(searchTerm);

  useEffect(() => {
    const urlParams = new URLSearchParams(Location.search);
    const searchTermFromUrl = urlParams.get('searchTerm');

    if (searchTermFromUrl) {
      setSearchTerm(searchTermFromUrl);
    }

  }, [location.search]); 
 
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

  useEffect(() => {
    const fetchNotificationCount = async () => {
      try {
        const res = await fetch(`/api/notifications/count/${currentUser._id}`);
        const data = await res.json();
        setNotificationCount(data.count);
      } catch (error) {
        console.log(error.message);
      }
    };

    if (currentUser) {
      fetchNotificationCount();
    }
  }, [currentUser]);

  const fetchNotifications = async () => {
    try {
      const res = await fetch(`/api/notifications/${currentUser._id}`);
      const data = await res.json();
      setNotifications(data.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleBellClick = () => {
    setDropdownOpen(!isDropdownOpen);
    if (!isDropdownOpen) {
      fetchNotifications();
    }
  };

  const markNotificationsAsRead = async () => {
    try {
      await fetch(`/api/notifications/markAsRead/${currentUser.username}`, {
        method: 'PATCH',
      });
      setNotifications(notifications.map((notif) => ({ ...notif, isRead: true })));
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleSeeAllClick = () => {
    navigate('/notifications');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const urlParams = new URLSearchParams(location.search);
    urlParams.set('searchTerm', searchTerm);
    const searchQuery = urlParams.toString();
    navigate(`/search?${searchQuery}`);
  };

  return (
    <div>
      <Navbar
        className="border-b-2 p-3 flex items-center justify-between"
       // style={{ backgroundColor: '#9D8189' }}
      >
       <Link
  to="/"
  className="self-center whitespace-nowrap text-sm sm:text-xl font-semibold dark:text-white"
>
<img src={miragelogotransparent} alt="miragelogotransparent" className="w-20 h-20 rounded-full" />
</Link> 

        <form onSubmit={handleSubmit}>
          <TextInput 
          type="text"
          placeholder="Search..."
          rightIcon={AiOutlineSearch}
          className="lg:inline"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>

        <Button className="w-12 h-10 lg:hidden" color="gray" pill>
          <AiOutlineSearch />
        </Button>

        <div className="flex gap-4 md:order-2 relative">
          <div>
            <button  className="relative px-3 py-3 rounded-md shadow-md"
            style={{ color: 'white', backgroundColor: '#9D8189' }} onClick={handleBellClick}>
              <BiBell size={27} />
              {notificationCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1 py-0.5 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                  {notificationCount}
                </span>
              )}
            </button>

            {isDropdownOpen && (
              <NotificationDropdown 
                notifications={notifications} 
                onSeeAllClick={handleSeeAllClick} 
              />
            )}
          </div>

          {currentUser ? (
            <Dropdown 
              inline
              label={
                <FaUserCircle size={50} className="relative px-3 py-1 rounded-md shadow-md"
                style={{ color: 'white', backgroundColor: '#9D8189' }}   /> 
              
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
              <Button className="text-[#F4ACB7] font-bold py-2 px-4 border-b-2 border-[#FFCAD4] hover:bg-[#F4ACB7] hover:text-white transition duration-300">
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
