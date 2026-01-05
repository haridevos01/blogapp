import { useEffect,useState } from "react";
import api from "../api/axios";
import BlogCard from "../components/BlogCard";

export default function Home(){
    const  [blogs,setBlogs] = useState([]);

    useEffect(()=>{
        api.get("/blogs").then((res)=> setBlogs(res.data));

    },[])

    return(
        <div className="max-w-5xl mx-auto p-4">
            <h1 className="text-2xl text-black mb-6">latest blogs</h1>
            <div className="grid md:grid-cols-3 gap-6">
                {blogs.map((blog)=>(
                    <BlogCard key ={blog.id} blog={blog}/>
                ))}
            </div>
        </div>
    )
}