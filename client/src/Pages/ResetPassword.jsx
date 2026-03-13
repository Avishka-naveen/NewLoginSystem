import React, { useState } from 'react'
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { useContext, useRef } from 'react';
import { AppContext } from '../Context/Appcontect';
import axios from 'axios';
import { toast } from 'react-toastify';

function ResetPassword() {

  const{backendUrl}=useContext(AppContext);
  axios.defaults.withCredentials=true;


  const navigate = useNavigate();
  const [email, setemail] = useState('');
  const[newpassword,setnewpassword]=useState('');
  const[otp,setotp]=useState(0);
  const inputRefs = useRef([]);

//this is used for show form respectivly 
  const[isEmailsent,setisEmailsent]=useState(false);
  const[isOTPsubmitted,setisOTPsubmitted]=useState(false);


  const handleInpput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  }

  const handlekeydown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  }
  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text');
    const pasteArray = paste.split('');
    pasteArray.forEach((Char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = Char;

      }
    });
  }

  const onsubmitemail = async (e) => {
    e.preventDefault();
    try {
      const{data}=await axios.post(backendUrl+'/api/send-reset-otp',{email});
      data.success ? toast.success(data.massage) : toast.error(data.massage);
      data.success &&  setisEmailsent(true);

      
    } catch (error) {
      toast.error(error.massage);
      
    }

  }
  const onsubmitotp = async (e) => {
    e.preventDefault();
    try {
      const otpArray=inputRefs.current.map(e=>e.value);
      setotp(otpArray.join(''));
      setisOTPsubmitted(true);
      
      
      
    } catch (error) {
      toast.error(error.massage);
      
    }

  }
  const onsubmitnewpassword = async (e) => {
    e.preventDefault();
    try {

      const{data}=await axios.post(backendUrl+'/api/reset-password',{email,otp,newpassword});
      data.success ? toast.success(data.massage):toast.error(data.massage);
      data.success && navigate('/login');
      
      
    } catch (error) {
      toast.error(error.massage);
      
    }

  }

  return (
    <>
      <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to bg-purple-400'>
        <img onClick={() => { navigate('/') }} src={assets.logo} className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'></img>

        {!isEmailsent && 

        <form onSubmit={onsubmitemail} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
          <h1 className='text-white text-2xl font-semibold text-center mb-4'>Reset Password</h1>
          <p className='text-indigo-300 text-center mb-6'>Enter Your registered email address</p>
          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <img src={assets.mail_icon} className='w-3 h-3'></img>
            <input type='email' placeholder='Enter your email:' className='text-white outline-none bg-transparent h-6' value={email}
              onChange={e => setemail(e.target.value)} required></input>
          </div>
          <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full mt-3'>Submit</button>

        </form> }

        {/* otp adding form */}

          {!isOTPsubmitted && isEmailsent &&
        <form onSubmit={onsubmitotp} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
          <h1 className='text-white text-2xl font-semibold text-center mb-4'>Reset Password OTP</h1>
          <p className='text-indigo-300 text-center mb-6'>Enter the 6-digit code sent to your email id.</p>

          <div className='flex justify-between mb-8' onPaste={handlePaste}>
            {Array(6).fill(0).map((_, index) => (
              <input type='text' maxLength='1' key={index} required
                className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md'
                ref={e => inputRefs.current[index] = e}
                onInput={(e) => handleInpput(e, index)}
                onKeyDown={(e) => handlekeydown(e, index)}
              ></input>
            ))}

          </div>
          <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900  
          text-white rounded-full text-lg font-semibold'>Submit</button>

        </form> }

        {/* enter new password form */}
          {isOTPsubmitted && isEmailsent && 
        <form onSubmit={onsubmitnewpassword} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
          <h1 className='text-white text-2xl font-semibold text-center mb-4'>New Password</h1>
          <p className='text-indigo-300 text-center mb-6'>Enter the new password below</p>
          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <img src={assets.lock_icon} className='w-3 h-3'></img>
            <input type='password' placeholder='Enter your password:' className='text-white outline-none bg-transparent h-6' value={newpassword}
              onChange={e => setnewpassword(e.target.value)} required></input>
          </div>
          <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full mt-3'>Submit</button>

        </form>}

      </div>
    </>
  )
}

export default ResetPassword
