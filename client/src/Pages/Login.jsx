import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../Context/Appcontect';
import axios from 'axios';
import { toast } from 'react-toastify';


function Login() {
    
    const navigate=useNavigate();

    const{backendUrl,setisLoggedin,getUserdata}=useContext(AppContext);

    const [state, setstate] = useState('Sign Up');
    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');

    const onSubmitHandller= async (e )=> {
        try {
            e.preventDefault();

            axios.defaults.withCredentials=true;
            
            if (state==='Sign Up') {
               const{data}= await axios.post(backendUrl+'/api/register',{name,email,password});

               if (data.success) {
                setisLoggedin(true);
                navigate('/');
               

                
               }else{
                toast.error(data.massage);
               }

                
            }else{
                const{data}= await axios.post(backendUrl+'/api/login',{email,password});

                if (data.success) {
                 setisLoggedin(true);
                 navigate('/');
                 getUserdata()//call user data function in appContext.jsx
                 toast.success("Successfully logged!");
                 
                }else{
                 toast.error(data.massage);
                }
 

            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }

    }


    return (
        <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to bg-purple-400 '>
            <img onClick={()=>{navigate('/')}} src={assets.logo} className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'></img>
            <div className='bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 cursor-pointer'>
                <h2 className='text-3xl font-semibold  text-white text-center mb-3'>
                    {state === 'Sign Up' ? 'Create  Account' : 'Login  '}</h2>
                <p className='text-center text-sm mb-6'>
                    {state === 'Sign Up' ? 'Create Your Account' : 'Login Your Account'}</p>


                <form onSubmit={onSubmitHandller}>
                    {state === 'Sign Up' && (
                        <div className='flex  items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C] mb-4'>
                            <img src={assets.person_icon}></img>
                            <input value={name} onChange={e => setname(e.target.value)}
                                className='outline-none bg-transparent' type='text' placeholder='Full Name' required></input>
                        </div>
                    )}

                    <div className='flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C] mb-4'>
                        <img src={assets.mail_icon}></img>
                        <input value={email} onChange={e => setemail(e.target.value)}
                            className='outline-none bg-transparent' type='email' placeholder='Email id' required></input>
                    </div>
                    <div className='flex  items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C] mb-4'>
                        <img src={assets.lock_icon}></img>
                        <input value={password} onChange={e => setpassword(e.target.value)}
                            className='outline-none bg-transparent' type='password' placeholder='Password' required></input>
                    </div>
                    <p onClick={()=>navigate('/resetpassword')} className='mb-3 text-indigo-500 cursor-pointer'>Forgot Password?</p>

                    <button className=" w-full py-2.5 duration-300 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium hover:bg-gradient-to-l">
                        {state}
                    </button>


                </form>
                {state === 'Sign Up' ? (
                    <p className='text-center text-gray-400 text-xs mt-4'>Alredy have an  account?{' '}
                        <span className='text-blue-400 cursor-pointer underline' onClick={() => {
                            setstate('Login');
                        }}>Login here</span>
                    </p>
                ) : (
                    <p className='text-center text-gray-400 text-xs mt-4'>Don't have an  account?{' '}
                        <span onClick={() => {
                            setstate('Sign Up');
                        }}
                            className='text-blue-400 cursor-pointer underline'>Sign Up</span>
                    </p>
                )}


            </div>

        </div>
    )
}

export default Login
