import User from "../models/User.js";

import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";  

//register
export const registerUser = async(req,res) =>{
    try{
        const {name,email,password }= req.body;

            //validation
            if(!name || !email || !password){
                return res.status(400).json({error:"please enter all fields"});
                }
                //check existing user
                const existingUser =  await User.findOne({email});
                if(existingUser){
                    return res.status(400).json({error:"user already exists"})
                }
                //hash password
                const hashedPassword = await bcrypt.hash(password,10);
                const user = await User.create({name,email,password:hashedPassword});

                res.status(201).json({
                    _id:user._id,
                    name:user.name,
                    email:user.email,
                    token:generateToken(user._id)
                })
            } catch(error){
                res.status(500).json({error:"registration failed"})
        }
    };


//login

export const loginUser = async (req,res)=>{
    try{
        const {email,password} = req.body;

        //find user
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({error:"user not found"})
        }

        //compare password
        const isMatch= await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({error:"Invalid credentials"})
        }

        res.json({
            _id:user._id,
            name:user.name,
            email:user.email,
            token:generateToken(user._id)
        })
    }catch(error){
        res.status(500).json({error:"login failed"})
    }
    }
