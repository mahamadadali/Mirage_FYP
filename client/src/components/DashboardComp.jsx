import React, { useEffect, useState } from 'react'
import { HiAnnotation, HiArrowNarrowUp, HiDocumentText, HiOutlineUserCircle } from 'react-icons/hi';
import { useSelector } from 'react-redux';

const DashboardComp = () => {

    const { currentUser } = useSelector((state) => state.user);

    const [users, setUsers] = useState([]);
    const [comments, setComments] = useState([]);
    const [poems, setPoems] = useState([]);

    const [totalUsers, setTotalUsers] = useState(0);
    const [totalComments, setTotalComments] = useState(0);
    const [totalPoems, setTotalPoems] = useState(0);

    const [lastMonthUsers, setLastMonthUsers] = useState(0);
    const [lastMonthComments, setLastMonthComments] = useState(0);
    const [lastMonthPoems, setLastMonthPoems] = useState(0);

    console.log(lastMonthComments);
 

    
    useEffect(() => {
        const fetchUsers = async () => {

            try {
                const res = await fetch(`/api/user/getUsers?limit=5`);
                const data = await res.json();

                if(res.ok) {
                    setUsers(data.users);
                    setTotalUsers(data.totalUsers);
                    setLastMonthUsers(data.lastMonthUsers);
                }

            } catch (error) {
                console.log(error.message);
            }
        };

        const fetchPoems = async () => {

            try {
                const res = await fetch(`/api/poem/getPoems?limit=5`);
                const data = await res.json();

                if(res.ok) {
                    setPoems(data.poems);
                    setTotalPoems(data.totalPoems);
                    setLastMonthPoems(data.lastMonthPoems);
                }

            } catch (error) {
                console.log(error.message);
            }
        };

        const fetchComments = async () => {

            try {
                const res = await fetch(`/api/comment/getComments?limit=5`);
                const data = await res.json();

                if(res.ok) {
                    setComments(data.comments);
                    setTotalComments(data.totalComments);
                    setLastMonthComments(data.lastMonthComments);
                }

            } catch (error) {
                console.log(error.message);
            }
        };

        if (currentUser.isAdmin) {
        fetchUsers();
        fetchPoems();
        fetchComments();
        }

    }, [currentUser])

  return (
   <div className='p-3 md:mx-auto'>
    <div className='flex-wrap flex gap-4 justify-center'>
    <h1 className="text-3xl font-bold text-center mb-6"
        style={{ color: '#9D8189' }}>Admin Dashboard</h1>
        <div className='flex flex-col p-3 dark:bg-slate-800 gap-4 md:w-72 w-full rounded-md shadow-md'>
             </div>
             <div className='flex flex-col p-3 dark:bg-slate-800 gap-4 md:w-72 w-full rounded-md shadow-md'>
                <div className='flex justify-between'>
                    <div className=''>
                        <h3 className='text-gray-500 text-md uppercase'>
                            Total Users
                        </h3>
                        <p className='text-2xl'>{totalUsers}</p>
                    </div>
                    <HiOutlineUserCircle className='bg-indigo-600 text-white rounded-full text-5xl p-3 shadow-lg'/>
                </div>
                <div className='flex gap-2 text-sm'>
                    <span className='text-green-500 flex items-center'>
                        <HiArrowNarrowUp />
                        {lastMonthUsers}
                    </span>
                    <div className='text-gray-500'>Last Month</div>
                   </div>
                   </div>
                   <div className='flex flex-col p-3 dark:bg-slate-800 gap-4 md:w-72 w-full rounded-md shadow-md'>
                <div className='flex justify-between'>
                    <div className=''>
                        <h3 className='text-gray-500 text-md uppercase'>
                            Total Comments
                        </h3>
                        <p className='text-2xl'>{totalComments}</p>
                    </div>
                    <HiAnnotation className='bg-indigo-600 text-white rounded-full text-5xl p-3 shadow-lg'/>
                </div>
                <div className='flex gap-2 text-sm'>
                    <span className='text-green-500 flex items-center'>
                        <HiArrowNarrowUp />
                        {lastMonthComments}
                    </span>
                    <div className='text-gray-500'>Last Month</div>
                   </div>
                   </div>
                <div className='flex flex-col p-3 dark:bg-slate-800 gap-4 md:w-72 w-full rounded-md shadow-md'>
                    <div className='flex justify-between'>
                        <div>
                            <h3 className='text-gray-500 text-md uppercase'>Total Poems</h3>
                            <p className='text-2xl'>{totalPoems}</p>
                        </div>
                        <HiDocumentText className='bg-lime-600 text-white rounded-full text-5xl p-3 shadow-lg'/>
                    </div>
                    <div className='flex gap-2 text-sm'>
                        <span className='text-green-500 flex items-center'>
                            <HiArrowNarrowUp />
                            {lastMonthPoems.length}
                        </span>
                        <div className='text-gray-500'>Last Month</div>
                    </div>            
                </div>
                
                </div>
                <div className='flex flex-wrap gap-4 py-3 mx-auto justify-center'>
                    <div>

                    </div>

                </div>

   </div>
  )
}

export default DashboardComp
