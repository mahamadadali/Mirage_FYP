import { Link } from 'react-router-dom';

const NavigationLinks = ({ currentUser }) => {
  if (!currentUser) return null;

  return (
    <div className="flex flex-col gap-2 text-[#3D3A4B]">
      {/* Common Link */}
      <Link to="/dashboard?tab=profile">Profile</Link>

      {currentUser.isAdmin ? (
        <>
          <Link to="/dashboard?tab=dash">Admin Dashboard</Link>
          <Link to="/dashboard?tab=users">Manage Users</Link>
          <Link to="/dashboard?tab=allpoems">All Poems</Link>
          <Link to="/dashboard?tab=comments">Comments</Link>
          <Link to="/dashboard?tab=genres">Genres</Link>
          <Link to="/dashboard?tab=allhelp">Admin Help</Link>
        </>
      ) : (
        <>
          <Link to="/dashboard?tab=dashboardUser">User Dashboard</Link>
          <Link to="/dashboard?tab=poems">My Posts</Link>
          <Link to="/dashboard?tab=documents">My Documents</Link>
          <Link to="/dashboard?tab=dashboardFriends">My Friends</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/create-prompt">Prompts</Link>
          <Link to="/dashboard?tab=help">Help</Link>
        </>
      )}
    </div>
  );
};

export default NavigationLinks;
