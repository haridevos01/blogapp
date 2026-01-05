 import { useAuth } from "../context/AuthContext";
 import { useNavigate } from "react-router-dom";
 import { useState } from "react";

 export default function Login() {
    const {login} = useAuth();
    const navigate = useNavigate();

    const [form,setForm] = useState({
        email:"",
        password:""
    })

    const submitHandler = async (e) => {
        e.preventDefault();
        await login(form.email,form.password);
        navigate("/");
    }
 



 return(
    <div className="max-w-md mx-auto mt-10 bg-blue p-6 rounded">
        <h2 className="text-xl text-white mb-4">Login</h2>
        <form onSubmit={submitHandler} className="space-y-4">
            <input 
            placeholder="Email"
            className="w-full p-2 bg-gray rounded"
            onChange={(e)=>setForm({...form,email:e.target.value})}/>

               <input 
            placeholder="Password"
            className="w-full p-2 bg-gray rounded"
            onChange={(e)=>setForm({...form,password:e.target.value})}/>
                        <button className="w-full bg-blue p-2 rounded text-white">
                            Login
                        </button>

        </form>
    </div>
 )
 }