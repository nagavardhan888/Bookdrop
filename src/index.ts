import type { HttpError } from "http-errors";
import express from "express";
import type { Request, Response, NextFunction } from "express";
import { config } from "./config/config.ts";
import globalerror from "./middlewares/globalerrorhandler.ts";
const app =  express();


app.get('/',(req,res,next)=>{
    res.send("welcome to the rest api")
})

app.use(globalerror)

export default app;