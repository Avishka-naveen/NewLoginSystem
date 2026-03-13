import React, { useContext } from 'react';
import {assets} from '../assets/assets.js';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../Context/Appcontect.jsx';
import axios from 'axios';
import { toast } from 'react-toastify';


function Navbar() {
  const navigate=useNavigate();
  const{ backendUrl,setisLoggedin,userData,setuserData,}=useContext(AppContext);

  const sendVerificationOtp = async () =>{
    try {

      axios.defaults.withCredentials=true;
      const{data}=await axios.post(backendUrl+'/api/send-verify-otp');
      if(data.success){
        navigate('/verifyemail');
        toast.success(data.massage);
      }else{
        toast.error(data.massage);
      }
    } catch (error) {
      toast.error(error.massage);
      
    }

  }

  const logout=async()=>{
    try {
      axios.defaults.withCredentials=true;
      const{data}=await axios.post(backendUrl+'/api/logout');
      data.success && setisLoggedin(false);
      data.success  && setuserData(false);
      navigate('/');
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <>
    <div className='w-full flex justify-between items-center p-4 sm:p-6 sm:px-24  fixed top-0'>
       <img src={assets.logo} className='w-28 sm:w-32'/>

       {userData ?
        <div className='w-8 h-8  cursor-pointer flex justify-center items-center rounded-full bg-black text-white 
        relative group '>
          {userData.name[0].toUpperCase()}
          <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-10'>
            <ul className='list-none m-0  p-2 bg-gray-100 text-sm'>
              {!userData.isAccounntVerified && <li onClick={()=>sendVerificationOtp()} className='py-1 px-2 hover:bg-gray-200 cursor-pointer'>Verify Email</li>}
              <li  onClick={()=>logout()} className='py-1 px-2 hover:bg-gray-200 cursor-pointer pr-10'>Logout</li>
            </ul>

          </div>
        </div>
            :
       <button onClick={()=>navigate('/login')}
       className='flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2
        text-gray-800 hover:bg-gray-100 transition-all'>Login<img src={assets.arrow_icon}></img></button>
      }

       
    </div>

  </>
  
  );
}

export default Navbar;
