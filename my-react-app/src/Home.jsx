import React from 'react'
import { Link } from 'react-router-dom'
import Login from './Login'
import Register from './Register'

function 
Home() {
  return (
    <div className=''>
  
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

<div>
  <Login/>
</div>
<div>
  <Register/>
</div>
    </div>
  )
}

export default Home