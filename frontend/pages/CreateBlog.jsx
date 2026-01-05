import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";

export default function CreateBlog() {
    const navigate = useNavigate();
    const [form,setForm] = useState({
        title:"",
        content:"",
        image:""
    });

    const submitHandler = async (e)=>{
        e.preventDefault();

        const data = new FormData();
        data.append("title",form.title);
        data.append("content",form.content);
        if(form.image) data.append("image",form.image);

        await api.post("/blogs",data);
        navigate("/");
    }


    return(
        <div className="max-w-2xl mx-auto p-6">
            <h2 className="text-xl text-white mb-4">write blog</h2>
            <form onSubmit={submitHandler} className=" space-y-4">
                <input
                placeholder="Title"
                className="w-full p-2 bg-gray rounded"
                onChange={(e)=>setForm({...form,title:e.target.value})}/>
                <textarea
                placeholder="Content"
                className="w-full p-2 bg-gray rounded h-40"
                onChange={(e)=>setForm({...form,content:e.target.value})}/>

                <input
                type="file"
                accept="image/*"
                onChange={(e)=>setForm({...form,image:e.target.files[0]})}/>
                <button className="w-full bg-blue p-2 rounded text-white ">publish</button>
            </form>
        </div>
    )
}