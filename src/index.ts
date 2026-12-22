import express from "express";

const app =  express();
app.get('/',(req,res)=>{
    res.send("welcome to the rest api")
})

export default app;