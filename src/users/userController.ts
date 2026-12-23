import Express  from "express";
import type { Request, Response, NextFunction } from "express";
const register =
(req:Request,res:Response,next:NextFunction)=>{
 res.json({
    message:"user registered successfully"
 })
}

export {register}