import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import DashSidebar from '../components/DashSidebar';
import DashProfile from '../components/DashProfile';
import DashPoems from '../components/DashPoems';
import DashDocuments from '../components/DashDocuments';
import DashUsers from '../components/DashUsers';
import DashPoemsAdmin from '../components/DashPoemsAdmin';
import DashComments from '../components/DashComments';
import DashboardComp from '../components/DashboardComp';
import DashboardUserComp from '../components/DashboardUserComp';
import DashHelp from '../components/DashHelp';
import DashHelpAdmin from '../components/DashHelpAdmin';
import DashGenres from '../components/DashGenres';
import DashboardFriends from '../components/DashboardFriends';


const Dashboard = () => {
  const location = useLocation();
  const [tab, setTab] = useState('');

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');

    if (tabFromUrl) {
      setTab(tabFromUrl);
    }
  }, [location.search]);

  console.log(tab);

  return (
    <div className="min-h-screen flex flex-col md:flex-row" > 
      {/* <div className="md:w-56" > */}
        {/* Sidebar */}
        {/* <DashSidebar /> */}
      {/* </div>  */}
      <div className="md:w-56 bg-[#FFCAD4] min-h-screen">
        <DashSidebar />
      </div>



      {tab === 'profile' ? <DashProfile /> : <div className="flex-1"> 
        

        {tab === 'poems' && <DashPoems />}

        {tab === 'documents' && <DashDocuments />}

        {tab === 'users' && <DashUsers />}

        {tab === 'help' && <DashHelp />}

        {tab === 'allhelp' && <DashHelpAdmin />}

        {tab === 'allpoems' && <DashPoemsAdmin/>}

        {tab === 'comments' && <DashComments />}

        {tab === 'genres' && <DashGenres />}

        {tab === 'dash' && <DashboardComp />}

        {tab === 'dashboardUser' && <DashboardUserComp />}

        {tab === 'dashboardFriends' && <DashboardFriends />}
         

    
      </div>}
    </div>
  );
}

export default Dashboard;