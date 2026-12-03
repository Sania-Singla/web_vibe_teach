import { User } from "../models/users_model.js"
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export async function getUserInfo(req, res){
    try{
        const userId = req.params.userId;

        const user = await User.findById(userId);

        if(user) {
            return res.status(200).json(user);
        }else {
            return res.status(404).json({message: "User not found"});
        }
    }catch(error){
        console.log(error);
    }


}

export async function getAllUsers(req, res){
    try{
        const users = await User.find();
        return res.status(200).json(users);
    }catch(error){
        console.log(error);
    }}

export async function createUser(req, res){
    try{
        const {name, age, emailId, password} = req.body;

        const encryptedPassword = await bcrypt.hash(password, 10);
        
        const user = await User.create({name, age, emailId, password:encryptedPassword});
        
        return res.status(201).json({
            message: "User created successfully",
            data:user
        });

    }catch(error){
        console.log(error);
    }}

export async function updateUser(req, res){
    try{
        const {name, age, emailId} = req.body;

        const updatedUser = await User.findByIdAndUpdate(req.params.userId, {name, age, emailId}, {new:true});

        return res.status(200).json({
            message: "User updated successfully",
            data: updatedUser
        });
    }catch(error){
        console.log(error);
    }}

export async function deleteUser(req, res){   
     try{
        const {userId} = req.params;

        const deletedUser = await User.findByIdAndDelete(userId);

        return res.status(200).json({
            message: "User deleted successfully",
            data: deletedUser
        });
    }catch(error){
        console.log(error);
    }}

export async function login(req, res) {
    try {
        const {emailId, password} = req.body;

        const user = await User.findOne({emailId});

        if(!user) {
            return res.status(404).json({message: "User not found"});
        }

        const isValid = await bcrypt.compare(password, user.password);

        if(!isValid) {
            return res.status(401).json({message: "Invalid password"});
        }

        // create cookie    
        const token = jwt.sign({userId:user._id, role:"admin"}, process.env.TOKEN_SECRET, {expiresIn: "1h"} );

        return res.status(200).cookie("token", token, {
            httpOnly:true,
            maxAge: 60*60*1000, // 1 hour
            sameSite:"None",
            secure:true
        }).json({message:"login successful", data:user});
    }catch(error) {
        console.log(error);
    }
}

export async function logout(req,res) {
    try{
        const userId = req.user.userId;

        const user = await User.findById(userId);

        if(!user) {
            return res.status(404).json({message: "User not found"});
        }

        return res.status(200).clearCookie("token", {
            httpOnly:true,
            sameSite:"None",
            secure:true
        }).json({message:"logout successful"});
    }catch(error){
        console.log(error);
    }
}