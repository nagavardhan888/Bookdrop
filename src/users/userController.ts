import Express  from "express";
import type { Request, Response, NextFunction } from "express";
import globalerror from "../middlewares/globalerrorhandler.ts";
import  CreateHttpError  from "http-errors";
const register =(req:Request,res:Response,next:NextFunction)=>{
  const {name,email,password} = req.body;
  
  if(!name || !email || !password){
    const createError = CreateHttpError(400, "the fields are required");
    next(createError);
    return;
  }
 res.json({
    message:"user registered successfully"
 })
}

export {register}