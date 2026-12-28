import createHttpError from 'http-errors';
import type {Request,Response,NextFunction} from 'express';
import jwt from 'jsonwebtoken'
import {config} from '../config/config.ts'

declare global {
    namespace Express {
        interface Request {
            userId?: string;
        }
    }
}

const accessToken = (req:Request,res:Response,next:NextFunction)=>{
    const token = req.headers.authorization?.split(' ')[1];
    if(!token){
        return next(createHttpError(401,'unauthorized'))
    }
       try {
        const decodedToken = jwt.verify(token, config.JWT_SECRET as string) as jwt.JwtPayload;
        if (typeof decodedToken.id !== 'string') {
            return next(createHttpError(401, 'unauthorized'));
        }
        req.userId = decodedToken.id;
        console.log('user id is:',req.userId);
        next();
    } catch (err) {
        return next(createHttpError(401, 'unauthorized'));
    }
}
export default accessToken
