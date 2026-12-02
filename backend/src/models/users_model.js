import {Schema, model} from "mongoose";

const userSchema = new Schema({
    name:{
        type:String, 
        required:true, 
        trim:true,
        unique:false
    },
    age:{
        type:Number,
        required:true,
        trim:true,
    },
    emailId:{
        type:String,
        required:true,
        trim:true,
        unique:true
    },
    password: {
        type:String, 
        required:true,
        trim:true
    }
});

export const User = new model("User", userSchema);
