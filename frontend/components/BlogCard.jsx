import {Link } from "react-router-dom";

export default function BlogCard({blog}){
    return(
        <div className="rounded overflow-hidden shadow">
            {blog.coverImage && (
                <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-48 object-cover"/>
            )}

            <div className="p-4">
                <h3 className="text-black text-lg font-semibold">
                    {blog.title}
                </h3>
                <p className="text-black text-sm mt-1">
                    by {blog.author?.name}
                </p>

                <Link to = {`/blog/${blog._id}`} className="text-blue-500 mt-3 inline-block">
                Read More</Link>
            </div>
        </div>
    )
}