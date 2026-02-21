import React, { useEffect, useState } from 'react'
import { getAllUsers } from './services/user.service';
import { Link } from 'react-router-dom';

function Users() {

    const[userarray,setUserarray] = useState([])

const getuser = async()=>{
    try{
       const docs = await getAllUsers();
       setUserarray(docs)
    }catch(error){
        console.log(error);
        
    }
}

useEffect(()=>{
    getuser();
},[])

  return (
    <div >


<div className='w-full bg-white fixed z-50 shadow mb-50 h-[100px] flex items-center lg:text-lg ' >
         <div className='flex items-center justify-between px-6 sm:px-12 md:px-24'>
           
             <div className='flex items-center space-x-6'>
             <div className='flex items-center gap-2'>
 
 
 
             </div>
             <div className='hidden md:flex items-center space-x-6 font-semibold text-dark ml-6'>
 
                    <Link className={location.pathname === '/' ? `text-blue-600`  : ""   } to="/">Home</Link>
                    <Link  className={location.pathname === '/register' ? `text-blue-600`  : ""   } to="/register">Register</Link>
                   <Link className={location.pathname === '/login' ? `text-blue-600`  : ""   }  to="/login">Login </Link>
                    <Link className={location.pathname === '/users' ? `text-blue-600`  : ""   }  to="/users">Users</Link>
 
             </div>
             </div>
             
         </div>
     </div>



















<div className='pt-30 bg-blue-300 h-screen'>
        <table className='border-collapse w-[50%]  m-auto shadow-2xl gap-5 pt-30 p-3'>
            <thead className='bg-gray-200 border-b-2 border-gray-200  '>
                <tr>
                    <th className='p-3 text-lg font-semibold tracking-wide text-left'>
                        serial.no
                    </th>
                    <th className='p-3 text-lg font-semibold tracking-wide text-left'     >
                        name
                    </th>
                    <th  className='p-3 text-lg font-semibold tracking-wide text-left'     >
                        email
                    </th>
                    <th className='p-3 text-lg font-semibold tracking-wide text-left'      >
                        Dob
                    </th>
                    <th  className='p-3 text-lg font-semibold tracking-wide text-left'         >
                        contact.no
                    </th>
                </tr>
            </thead>

            <tbody>
             {
                userarray.length > 0 && userarray.map((user, index)=>(
                    <tr className='bg-white' key={index}>
                         <td className='p-3 text-sm text-gray-700 text-2xl font-bold'>
                            {index + 1}
                         </td>
                         <td className='p-3 text-sm text-gray-700'>

                            {user.name}
                         </td>
                         <td className='p-3 text-sm text-gray-700'>
                            {user.email}
                         </td>
                         <td className='p-3 text-sm text-gray-700'>
                            {user.dob}
                         </td>
                         <td className='p-3 text-sm text-gray-700'>
                            {user.contact}
                         </td>
                    </tr>
                ))
             }
            </tbody>
            


        </table>
        </div>
    </div>
  )
}

export default Users