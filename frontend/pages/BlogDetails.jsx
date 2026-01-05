import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import {useAuth} from "../context/AuthContext.jsx"

export default function BlogDetails() {
    const {id} = useParams();
    const navigate= useNavigate();
    const {user}=useAuth();

    const [blog,setBlog] =useState(null);





    useEffect(()=>{
        if(!id) return;
        api.get(`/blogs/${id}`).then((res)=> setBlog(res.data)).catch(console.error);
    },[id]);

    const deleteHandler= async ()=>{
        await api.delete(`/blogs/${id}`);
        navigate("/");
    }

if(!blog) return null;
const isAuthor = user?._id === blog.author?._id;



return(
    <div className="max-w-3xl mx-auto p-4">
        {blog.coverImage && (
            <img 
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-64 object-cover rounded"/>
        )}
        <h1 className="text-3xl text-black">{blog.title}</h1>
        <p className="text-black mb-6">
            by {blog.author?.name}
        </p>
        <p className="leading-relaxed">{blog.content}</p>
        {isAuthor && (
            <div className="mt-6 flex gap-4">
                <button
                onClick={()=>navigate(`/edit/${id}`)}
                className="bg-amber-300 px-4 py-2 rounded">
                    Edit
                </button>
                <button 
                onClick={deleteHandler} className="bg-red-500 px-4 py-2 rounded">Delete</button>
                </div>
        )}
    
    </div>
)}