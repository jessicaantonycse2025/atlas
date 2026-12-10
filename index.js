const express=require('express')
const mongoose=require('mongoose');
require('dotenv').config();



const app=express();
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("connected to mongoDb atlas")
})
.catch((err)=>{
    console.log(err.message)
})


app.listen(process.env.port||3000,()=>{
    console.log('Server is running on port 3000')
})