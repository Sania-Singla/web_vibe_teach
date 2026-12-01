import {Router} from "express";

const router = Router();

import verify_login from "../middlewares/login_verify.js";
import {getUserInfo, getAllUsers, createUser, updateUser, deleteUser} from "../controllers/user_controller.js";


router.get("/info/:userId", getUserInfo);
router.get("/all", getAllUsers);
router.post("/create", createUser);
router.patch("/update/:userId", updateUser);
router.delete("/delete/:userId", deleteUser);

export  {router};