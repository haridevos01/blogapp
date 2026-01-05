import Blog from "../models/Blog.js";
import cloudinary from "../config/cloudinary.js";
//create blog

export const createBlog = async (req,res)=>{
    try{
        const {title,content} = req.body;
       
        if(!title || !content){
            return res.status(400).json({error:"Title and contnet are required"})
        }

        let imageUrl="";

        //upload image if exist
        if(req.file){
            const result = await cloudinary.uploader.upload_stream(
                {folder:"blogs"},
                async(error,result)=>{
                    if(error){
                        return res.status(500).json({error:"Image upload failed"})
                    }

        const blog = await Blog.create({
            title,
            content,
            coverImage:result.secure_url,
            author:req.user._id,
        });

        return res.status(201).json(blog);
    }
            )
result.end(req.file.buffer);
}else{
    const blog = await Blog.create({
        title,
        content,
        author:req.user._id || null,
    });
    return res.status(201).json(blog);
}}
    catch(error){
        res.status(500).json({error:"blog creation failed"})
    }
};

//get all blogs
export const getAllBlogs = async(req,res)=>{
    try{
        const blogs = await Blog.find({published:true})
        .populate("author","name email")
        .sort({createdAt: -1});
        res.json(blogs);
    }catch(error){
        res.status(500).json({error:"Failed to fetch blogs"})
    }
}


//get single blog
export const getSingleBlog = async(req,res)=>{
try{
    const blog = await Blog.findById(req.params.id)
    .populate("author","name email")

    if(!blog){
        return res.status(404).json({error:"Blog not found"})
    }
    res.json(blog);
}catch(error){

    res.status(500).json({error:"Failed to fetch blog"})
}
}


// update blog
export const updateBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({ error: "Blog not found" });
        }

        if (blog.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: "You are not authorized to update this blog" });
        }

        blog.title = req.body.title || blog.title;
        blog.content = req.body.content || blog.content;

        if (req.file) {
            const imageUrl = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    { folder: "blogs" },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result.secure_url);
                    }
                );
                stream.end(req.file.buffer);
            });

            blog.coverImage = imageUrl;
        }

        const updatedBlog = await blog.save();
        return res.json(updatedBlog);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to update blog" });
    }
};


    //delete blog

    export const deleteBlog =async(req,res)=>{
        try{
           const blog =await Blog.findById(req.params.id);

           if(!blog){
            return res.status(404).json({error:"Blog not found"})
           }

           if(blog.author.toString() !== req.user._id.toString()){
            return res.status(403).json({error:"You are not authorized to delete this blog"})
           }
           await blog.deleteOne();
           res.json({message:"blog deleted successfully"});
        }
        catch(error){
        res.status(500).json({error:"Failed to delete blog"})
    }
    }


