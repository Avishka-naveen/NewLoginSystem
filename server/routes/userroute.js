import express  from 'express';

import userAuth from '../middleware/userAuth.js';
import { getuserdata } from '../controller/userContoller.js';

const  userrouter=express.Router();


userrouter.get('/data',userAuth,getuserdata);



export default userrouter;

