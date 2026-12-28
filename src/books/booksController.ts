import type { NextFunction, Request, Response } from "express";
import type multer from "multer";
import cloudinary from "../config/cloudinary.ts"; // adjust path to match src/config/cloudinary.ts
import path from "node:path";
import mongoose from 'mongoose'
import fs from 'node:fs'
import Book from './booksModel.ts'
const createBook = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const files = req.files as
      | { [fieldname: string]: Express.Multer.File[] }
      | undefined;

    const coverImage = files?.coverImage?.[0];
    if (!coverImage) {
      return res.status(400).json({ message: "coverImage file is required" });
    }

    const coverImageMimeType = coverImage.mimetype.split("/")[1] || "jpeg";

    const upload = await cloudinary.uploader.upload(coverImage.path, {
      filename_override: coverImage.originalname,
      folder: "books/coverImages",
      format: coverImageMimeType,
    });


    const bookFileName = files?.file?.[0]?.filename;
    const bookFilePath = path.resolve(process.cwd(),'public/data/uploads',bookFileName || ' ')

    const BookUploadResult = await cloudinary.uploader.upload(bookFilePath,{
     resource_type:'raw',
     filename_override: bookFileName??'document.pdf',
     folder:'books/files',
     format:'pdf'
    })
     const newBook = await Book.create({
      title:req.body.title,
      genre:req.body.genre,
      author:new mongoose.Types.ObjectId("6b2d5dad905f7d8a4ed1d90d"),
      coverImage: upload.secure_url,
      file: BookUploadResult.secure_url

     })

   await fs.promises.rm(bookFilePath, { force: true });
    await fs.promises.rm(coverImage.path, { force: true });

    return res.status(201).json({
      message: "created book",
      coverImageUrl: upload.secure_url,
      fileUrl: BookUploadResult.secure_url,
    });





















  } catch (error) {
    next(error);
  }
};

export { createBook };
