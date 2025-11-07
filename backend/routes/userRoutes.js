
import {allUsers,deleteUser,getLoggedUser,loginUser,registerUser} from '../controllers/Usercontroller.js'

import express from "express";
import { validateToken } from '../Middlewares/validateToken.js';
const router= express.Router();

router.get("/allusers",validateToken, allUsers)
router.post("/register",registerUser)
router.post("/login", loginUser)
router.delete("/delete/:id",validateToken,deleteUser)
router.get("/getloggeduser/:id",validateToken, getLoggedUser)



export default router;

