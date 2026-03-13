import express  from 'express';
import { isAuthenticated, login, logout, resetpassword, resgister, sendResetotp, sendVeryfyOtp, verifyEmail } from '../controller/authController.js';
import userAuth from '../middleware/userAuth.js';

const  authrouter=express.Router();

authrouter.post('/register',resgister);
authrouter.post('/login',login);
authrouter.post('/logout',logout);
authrouter.post('/send-verify-otp',userAuth,sendVeryfyOtp);
authrouter.post('/verify-account',userAuth,verifyEmail);
authrouter.get('/is-auth',userAuth,isAuthenticated);
authrouter.post('/send-reset-otp',sendResetotp);
authrouter.post('/reset-password',resetpassword);



export default authrouter;

