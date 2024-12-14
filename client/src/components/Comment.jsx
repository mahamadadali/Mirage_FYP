import React, { useEffect, useState } from 'react'
import moment from 'moment';
import { FaUser } from 'react-icons/fa';

const Comment = ({ comment }) => {

    const [user, setUser] = useState({});

    console.log(user);


    useEffect(() => {
        const getUser = async () => {
            try {
               const res = await fetch(`/api/user/${comment.userId}`); 
               const data = await res.json();

               if(res.ok) {
                setUser(data);
               }

            } catch (error) {
              console.log(error.message);  
            }
        };
        getUser();
    }, [comment]);



  return (
    <div className="flex flex-col p-4 border-b dark:border-gray-600 text-sm">
     <div className='flex-shrink-0 mr-3'>
    <div className='w-10 h-10 rounded-full bg-gray-200 flex justify-center items-center'>
        <FaUser className='text-gray-500' size={24} /> {/* User Icon */}
    </div>
</div>
    <div className='flex items-center mb-1'>
        <span className='font-bold mr-1 text-xs truncate'>
            {user ? `@${user.username}` : 'anonymous user'}
        </span>
        <span className='text-gray-500 text-xs'>
            {moment(comment.createdAt).fromNow()}
        </span>
     </div>

   
    <p className='text-gray-500 pb-2'>{comment.content}</p>
   
    </div>
  )
}

export default Comment;
