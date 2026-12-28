import type { User } from "../users/userTypes.ts";
import mongoose from 'mongoose'
export interface Book {
 _id:string;
 title:string;
 author:mongoose.Types.ObjectId;
 genre:string;
 coverImage:string;
 file:string

}