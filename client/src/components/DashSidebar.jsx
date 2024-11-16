import { useState, useEffect } from 'react';
import { Sidebar } from 'flowbite-react';
import { useSelector } from 'react-redux';
import { HiUser , HiChartPie } from 'react-icons/hi';
import { Link, useLocation } from 'react-router-dom'; 

const DashSidebar = () => { 
  const currentUser   = useSelector((state) => state.user);
  const location = useLocation();
  const [tab, setTab] = useState('');

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');

    if (tabFromUrl) {
      setTab(tabFromUrl);
    }
  }, [location.search]);

  return (
    <Sidebar style={{ backgroundColor: '#FFCAD4' }} className="w-full p-2"> 
      <Sidebar.Items>
        <Sidebar.ItemGroup>
          {currentUser  && (
            <Link to="/dashboard?tab=dash">
              <Sidebar.Item
                active={tab === 'dash'}
                icon={HiChartPie}
                as="div"
                className="flex items-black center gap-2 text-e hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
              >
                Dashboard
              </Sidebar.Item>
            </Link>
          )}
          {currentUser  && (
            <div className="my-2"> {/* Added margin for gap between items */}
              <Link to="/dashboard?tab=profile">
                <Sidebar.Item
                  active={tab === 'profile'}
                  icon={HiUser }
                  as="div"
                  className="flex items-center gap-2 text-black hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >
                  Profile
                </Sidebar.Item>
                <Sidebar  active={tab === 'profile'}
                  icon={HiUser }
                  as="div"
                  className="flex items-center gap-2 text-black hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >My Posts</Sidebar>
                <Sidebar  active={tab === 'profile'}
                  icon={HiUser }
                  as="div"
                  className="flex items-center gap-2 text-black hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >My Documents</Sidebar>
                <Sidebar  active={tab === 'profile'}
                  icon={HiUser }
                  as="div"
                  className="flex items-center gap-2 text-black hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >Explore</Sidebar>
                <Sidebar  active={tab === 'profile'}
                  icon={HiUser }
                  as="div"
                  className="flex items-center gap-2 text-black hover:bg-[#F4ACB7] transition-colors duration-200 p-2 rounded" // Added padding and rounded corners
                >Help</Sidebar>
              </Link>
            </div>
          )}
        </Sidebar.ItemGroup>
      </Sidebar.Items>
    </Sidebar>
  );
};

export default DashSidebar;