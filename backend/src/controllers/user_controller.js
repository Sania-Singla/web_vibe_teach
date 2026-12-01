import { User } from "../models/users_model.js"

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
        const {name, age, emailId} = req.body;
        console.log(name, age, emailId);
        
        const user = await User.create({name, age, emailId});
        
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