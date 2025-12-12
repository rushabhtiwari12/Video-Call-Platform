import express from 'express';
import {ENV} from './lib/env.js';
const app=express();
app.get("/health",(req,res)=>{
    res.status(200).json({message:"api is up and running"});
})
console.log(ENV.PORT);
console.log(ENV.DB_URL);
app.listen(ENV.PORT,()=>{
    console.log("Server is running on port 3000");
})