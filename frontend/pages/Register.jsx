 import { useAuth } from "../context/AuthContext";
 import { useNavigate } from "react-router-dom";
 import { useState } from "react";

export default function RegisterPage() {
    const {register} = useAuth();
    const navigate = useNavigate();

    const [form,setForm] = useState({
        name:"",
        email:"",
        password:""
    })

    const submitHandler=async (e)=>{
        e.preventDefault();
        await register(form.name,form.email,form.password);
        navigate("/");
    }

    return(

        <div className="max-w-md mx-auto mt-10  p-6 rounded">
            <h2 className="text-xl text-white mb-4">Create Account</h2>
            <form onSubmit={submitHandler} className="space-y-4">
                <input placeholder="Name"
                className="w-full p-2 bg-gray rounded"
                onChange={(e)=> setForm({
                    ...form,name:e.target.value
                })}/>

                <input placeholder="Email"
                className="w-full p-2 bg-gray rounded"
                onChange={(e)=> setForm({
                    ...form,email:e.target.value
                })}/>

                <input 
                type="password"
                placeholder="password"
                className="w-full p-2 bg-gray rounded"
                onChange={(e)=> setForm({
                    ...form,password:e.target.value
                })}/>

                <button className="w-full bg-blue p-2 rounded text-white">Register</button>
            </form>
        </div>
        
    )
}