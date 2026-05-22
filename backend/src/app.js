const express =require('express');
const dns=require("dns");
const multer=require("multer");
const uploadFile=require("./services/storage.service.js")
const postModel = require('./models/post.create.js');
const cors=require('cors')

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])
const app=express();
app.use(cors())
app.use(express.json());

const upload=multer({storage :multer.memoryStorage()})

app.post("/post", upload.single("image") ,async(req,res)=>{
   const result =await uploadFile(req.file.buffer);
   const post=await postModel.create({
    image:result.url,
    caption:req.body.caption
   })

   res.status(201).json({
    message:"Post create successfully",
    post
   })
})

app.get("/feed",async(req,res)=>{
    const post=await postModel.find();

    res.status(200).json({
        message:"fetched sucessfully",
        post
    })
})



module.exports=app