import express from 'express';
import { getAllBlogs,createBlog,getSingleBlog,updateBlog,deleteBlog } from '../controllers/blogController.js';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/upload.middleware.js';
const router= express.Router();

//public 

router.get("/",getAllBlogs);
router.get("/:id",getSingleBlog);


//protected
router.post("/",protect,upload.single("image"),createBlog);
router.put("/:id",protect,upload.single("image"),updateBlog);
router.delete("/:id",protect,deleteBlog);

export default router;