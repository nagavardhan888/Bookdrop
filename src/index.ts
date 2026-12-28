import type { HttpError } from "http-errors";
import express from "express";
import type { Request, Response, NextFunction } from "express";
import { config } from "./config/config.ts";
import globalerror from "./middlewares/globalerrorhandler.ts";
import userRouter from "./users/userRouter.ts";
import bookRouter from "./books/booksRouter.ts";
import cors from 'cors'
const app =  express();
app.use(cors({
    origin:config.CLIENT_URL
}))
app.use(express.json())

app.get('/',(req,res,next)=>{
    res.send("welcome to the rest api")
})

app.use('/api/users',userRouter)
app.use('/api/books',bookRouter)

app.use(globalerror)

export default app;