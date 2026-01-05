import multer from "multer";

//store file in memory
const storage = multer.memoryStorage();

const filefilter= (req,file,cb)=>{
    if(file.mimetype.startsWith("images/")){
        cb(null,true);
    }else{
        cb(new Error("Only images files are allowed"),false);

    }
    
};

const upload= multer({storage, filefilter,
    limits:{ fileSize: 2* 1024* 1024}});


    export default upload;