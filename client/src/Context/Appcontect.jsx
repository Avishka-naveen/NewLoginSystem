import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AppContext=createContext(); 

export const AppContextProvider=(props)=>{

    axios.defaults.withCredentials=true;


    const backendUrl=import.meta.env.VITE_BACKEND_URL;
    const[isLoggin,setisLoggedin]=useState(false);
    const[userData,setuserData]=useState(false);


    const getAuthstate=async ()=>{
      try {
         const {data}=await axios.get(backendUrl +'/api/is-auth');
         if(data.success){
            setisLoggedin(true);
            getUserdata();
         }
      } catch (error) {
            toast.error(error.response?.data?.massage || error.massage);
      }  
    }


    const getUserdata=async()=>{
        try {
            const{data}=await axios.get(backendUrl+'/api/user/data');
       
            
            data.success ? setuserData(data.userData):toast.error(data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    }
   
    useEffect(()=>{
        getAuthstate();//this useEffect hook use to run getAuthstate funtion run when page loaded
    },[])

    const value={
        backendUrl,
        isLoggin,setisLoggedin,
        userData,setuserData,
        getUserdata,
    }
    return(
        <AppContext.Provider value={value}>
            {props.children}

        </AppContext.Provider>
    )

    
}