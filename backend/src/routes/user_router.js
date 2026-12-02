import {Router} from "express";

const router = Router();

import verify_login from "../middlewares/login_verify.js";
import {getUserInfo, getAllUsers, createUser, updateUser, deleteUser,login, logout} from "../controllers/user_controller.js";


router.get("/info/:userId", getUserInfo);
router.get("/all", getAllUsers);
router.post("/create", createUser);  // user account creation 

router.post("/login", login);

router.use(verify_login)  // ** all routes below this will be using this verify_login middleware

router.get("/private-info", (req, res) => {
    return res.status(200).json({message:"This is a private route"});
})
router.get("/logout", logout);  // verify_login middleware will check the token and add the user property to req.user to be further used by the controller (logout)
router.patch("/update/:userId", updateUser); 
router.delete("/delete/:userId", deleteUser);


export  {router};