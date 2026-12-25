import type { Request, Response, NextFunction } from "express";
import createHttpError from "http-errors";

const createBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
)=>{
    return res.send("created book")
}

export {createBook}