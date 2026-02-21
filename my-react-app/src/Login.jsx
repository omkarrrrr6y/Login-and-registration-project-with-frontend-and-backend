import React, { useState } from 'react'
import { SiTicktick } from "react-icons/si";
import { FaRegUser } from "react-icons/fa";
import { FaUnlockAlt } from "react-icons/fa";
import { login } from './services/user.service';

import { Link } from 'react-router-dom';


function Login() {

const [user,setUser] = useState({

    username: "",
    password: ""


})

const submitForm = async (e) =>{
    e.preventDefault();
  const res = await  login(user);

  alert(res.message);
  setUser({


    username: "",
    password: ""

  })
}





  return (
<>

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


<div className='bg-blue-300 h-full w-full flex justify-center items-center p-10 pt-35 pb-6'>



<form onSubmit={submitForm} className="  w-[35%] bg-black flex flex-col items-center  ">

<button className="hover:bg-gray-600  text-2xl font-bold bg-gray-500 text-white w-[80%] rounded-lg mt-6 mb-4 p-1 text-blue-400">
  SIGN_IN
</button>

<div className="p-6">
  <img className="h-[250px]" src="    https://i.pinimg.com/474x/09/64/03/09640380fe9e45c7cc7c786e25c09985.jpg    " alt="" />
    
</div>
<div className="w-full flex justify-center items-center gap-2">
<FaRegUser className="text-white"/>
 
<input className="mr-5 outline-none hover:bg-gray-600   text-2xl w-[80%] p-2 mt-3 bg-gray-500 text-white font-semibold  rounded-lg" type="contact" placeholder="Username"
required value={user.username}
onChange={(e) => setUser({...user, username: e.target.value})}

/>
</div>

<div className="w-full flex justify-center items-center gap-2">
<FaUnlockAlt className="text-white"/>
 
<input className=" mr-5  outline-none hover:bg-gray-600   text-2xl w-[80%] p-2 mt-3 bg-gray-500 text-white font-semibold  rounded-lg" type="contact" placeholder="Password" 
required value={user.password}
onChange={(e) => setUser({...user, password: e.target.value})}


/>
</div>









<div className="flex justify-evenly gap-30 pt-3">

<p className="text-green-300 flex justify-between items-center gap-2"> 
  <SiTicktick className="text-green-300"/>
Remember me
</p>

<p className="text-green-300 flex "> 
  
forgot the Password?
</p>

</div>

<button className="hover:bg-orange-600 text-white hover:text-white text-2xl font-bold bg-red-600 w-[80%] rounded-lg mt-6 mb-4 p-1 text-blue-400">
  LOGIN
</button>
</form>
    </div>


    </div>


</>
  )
}

export default Login