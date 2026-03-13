import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';
import { text } from 'express';
import transporter from '../config/nodemail.js';
// import mongoose from 'mongoose';

import { PASSWORD_RESET ,NEW_LOGING,SEND_OTP} from '../config/EmailTemplate.js';


export const resgister=async(req,res)=>{
    const{name,email,password}=req.body;
    if (!name ||!email||!password) {
       return res.json({success:false,massage:'missing details'})
    } 
    try {
        const existingUser=await userModel.findOne({email});
        if (existingUser) {
           return res.json({success:false,massage:'User alredy  exists'});
            
        }

        const hashedpassword=await bcrypt.hash(password,10);
        const user=new userModel({name,email,password:hashedpassword});
        await user.save();


        const token =jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});

        res.cookie('token',token, {
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite:process.env.NODE_ENV==='production'?'none':'strict',
            maxAge:7*24*60*60*1000



        });
        //---------------send a email---------------//
        
        const mailOptions={
            from:process.env.SENDER_EMAIL,
            to:email,//req body email
           subject:'Welcome From NEWLOGIN!',
           //text:`welcome to mern-react website.your account has been created with email id :${email}`,
           html:NEW_LOGING.replace("{{email}}",email)


            
        }
        await transporter.sendMail(mailOptions);
        
        return res.json({success:true});


        
    } catch (error) {
        res.json({success:false,massage:error.massage})
    }
        
    
}

//--------loging----------

export const login =async(req,res)=>{
    const {email,password}=req.body;
    if (!email || !password) {
        return res.json({success:false,massage:'email and password is requied'})
        
    } 
    try {
        const user=await userModel.findOne({email});
        if (!user) {
            return res.json({success:false,massage:'invalied email'});
            
        } 
        const isMatch=await bcrypt.compare(password,user.password);
        if (!isMatch) {
            return res.json({success:false,massage:'invalied password'});
        
        }
        const token =jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});

        res.cookie('token',token, {
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite:process.env.NODE_ENV==='production'?'none':'strict',
            maxAge:7*24*60*60*1000



        });
        return res.json({success:true});

            
        
        
    } catch (error) {
        return res.json({success:false,massage:error.massage});
        
    }
        
    

}

//--------------logout-----------------

export const logout=async(req,res)=>{
    try {
        res.clearCookie('token',{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite:process.env.NODE_ENV==='production'?'none':'strict',
            maxAge:7*24*60*60*1000

        });
        return res.json({success:true,massage:'logged out'});
        
    } catch (error) {
        return res.json({success:false,massage:error.massage});
        
    }

}

//-------------------email otp----------------------------
export const sendVeryfyOtp = async  (req,res) => {
    try {
        const userId=req.userId;
        const user=await userModel.findById(userId);
        
        if (user.isAccounntVerified) {
            return res.json({success:false,massage:'Account alredy verified'});

        }
        const otp=String(Math.floor(1000 + Math.random()*900000));
        user.verifyotp=otp;
        user.verifyotpExpireAt=Date.now() + 24*60*60*1000;

        await user.save();
        
        const mailOptions={
            from:process.env.SENDER_EMAIL,
            to:user.email,//req body email
           subject:'Account Verificatoin OTP',
           //text:`Your OTP is ${otp} .Verfy Your Accont useing this OTP.`
           html:SEND_OTP.replace("{{otp}}",otp)
            
        }
        await transporter.sendMail(mailOptions);
        
        return res.json({success:true,massage:'Verification OTP sent on Email'});
    
    } catch (error) {
        return res.json({success:false,massage:error.massage});
    }

}
//----------------veryfy otp----------
export const verifyEmail = async(req,res) => {
    const otp=req.body.otp;
    const userId=req.userId;

    if (!userId || !otp) {
        return res.json({success:false,massage:'Missing Details'});
    }
    try {
        const user=await userModel.findById(userId);
        if (!user) {
            return res.json({success:false,massage:'User not found'}); 
            
        }
        if (user.verifyotp===''||user.verifyotp !==otp) {
            return res.json({success:false,massage:'Invalied OTP'}); 
            
        }
        if(user.verifyotpExpireAt < Date.now()){
            return res.json({success:false,massage:' OTP Expired'}); 
        }
        user.isAccounntVerified=true;
        user.verifyotp='';
        user.verifyotpExpireAt=0;

        await user.save();

        return res.json({success:true,massage:' Email Verify successfully'}); 



    } catch (error) {
        return res.json({success:false,massage:error.massage});
    }

}
// this is use to check user is stay logged (check token expire 7D)
export const isAuthenticated = async (req,res) => {
    try {
        return res.json({success:true});
    } catch (error) {
        return res.json({success:false,massage:error.massage});
    }

}

//send password rest otp

export const sendResetotp= async(req,res)=>{
    const email=req.body;
    if (!email) {
        return res.json({success:false,massage:'email required'});
    }
    try {
        const user=await userModel.findOne(email);
        if (!user) {
            return res.json({success:false,massage:'user not found'});
        }

        const otp=String(Math.floor(1000 + Math.random()*900000));
        user.resetotp=otp;
        user.resetotpExpireAt=Date.now() + 15*60*1000;

        await user.save();
        
        const mailOptions={
            from:process.env.SENDER_EMAIL,
            to:user.email,//req body email
           subject:'Password rest OTP',
           //text:`Your reset OTP password is ${otp} .Verfy Your Accont useing this OTP.`
           html:PASSWORD_RESET.replace("{{otp}}",otp)
            
        }
        await transporter.sendMail(mailOptions);

        return res.json({success:true,massage:'Otp sent on your email '});
        

        
    } catch (error) {
        return res.json({success:false,massage:error.massage});
    }
}

//reset user password

export const resetpassword=async(req,res)=>{
    const{email,otp,newpassword}=req.body;
    if(!email||!otp||!newpassword){
        return res.json({success:false,massage:'email ,otp,new password are required'});

    }
    try {
        const user=await userModel.findOne({email});
        if (!user) {
            return res.json({success:false,massage:'user not found'});
            
        }
        if(user.resetotp!==otp ||user.resetotp==''){
            return res.json({success:false,massage:'invalied otp'});
        }
        if(user.resetotpExpireAt < Date.now()){
            return res.json({success:false,massage:' otp expired'});
        }

        const hashedpassword=await bcrypt.hash(newpassword,10);
        user.password=hashedpassword;
        user.resetotp='';
        user.resetotpExpireAt=0;

        await user.save();
        return res.json({success:true,massage:'password has been reset successfully '});



    } catch (error) {
        return res.json({success:false,massage:error.massage});
    }
}

