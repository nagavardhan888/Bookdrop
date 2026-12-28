import type { NextFunction, Request, Response } from "express";
import type multer from "multer";
import cloudinary from "../config/cloudinary.ts"; // adjust path to match src/config/cloudinary.ts
import path from "node:path";
import createHttpError from "http-errors";
import mongoose from "mongoose";
import fs from "node:fs";
import Book from "./booksModel.ts";
const createBook = async (req: Request, res: Response, next: NextFunction) => {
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
    const bookFilePath = path.resolve(
      process.cwd(),
      "public/data/uploads",
      bookFileName || " ",
    );

    const BookUploadResult = await cloudinary.uploader.upload(bookFilePath, {
      resource_type: "raw",
      filename_override: bookFileName ?? "document.pdf",
      folder: "books/files",
      format: "pdf",
    });
    const newBook = await Book.create({
      title: req.body.title,
      genre: req.body.genre,
      author: new mongoose.Types.ObjectId("6b2d5dad905f7d8a4ed1d90d"),
      coverImage: upload.secure_url,
      file: BookUploadResult.secure_url,
    });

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

const updateBook = async (req: Request, res: Response, next: NextFunction) => {
  const bookId = req.params.id;
  const { title, genre } = req.body;

  try {
    const book = await Book.findById(bookId);
    if (!book) {
      return next(createHttpError(404, "Book not found"));
    }

    const updates: Record<string, unknown> = {};
    if (title !== undefined) updates.title = title;
    if (genre !== undefined) updates.genre = genre;
    if (req.file) {
      const uploadResult = await cloudinary.uploader.upload(req.file.path, {
        folder: "books",
      });
      updates.coverImage = uploadResult.secure_url;
    }

    const updatedBook = await Book.findByIdAndUpdate(
      bookId,
      { $set: updates },
      { new: true, runValidators: true },
    );

    return res.status(200).json({
      message: "Book updated successfully",
      book: updatedBook,
    });
  } catch (err) {
    if ((err as { name?: string }).name === "CastError") {
      return next(createHttpError(400, "Invalid book ID"));
    }
    return next(createHttpError(500, "internal server error"));
  }
};

const getBooks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const listBooks = await Book.find();
    return res.status(200).json({
      message: "books fetched succesfully",
      books: listBooks,
    });
  } catch (err) {
    return next(createHttpError(500, "internal server Error"));
  }
};

const getBookById = async (req: Request, res: Response, next: NextFunction) => {
  const BookId = req.params.id;
  const FoundBook = await Book.findById(BookId);
  if (!FoundBook) {
    return next(createHttpError(400, "book with this id is not found"));
  }
  res.status(200).json({
    message: "book fetched successfully",
    book: FoundBook,
  });
};

const deleteBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const BookId = req.params.id;
    const deletedBook = await Book.findByIdAndDelete(BookId);
    if (!deletedBook) {
      return next(createHttpError(400, "book with this id is not found"));
    }
    res.status(200).json({
      message: "book deleted succesfully",
      book: deletedBook,
    });
  } catch (err) {
    return next(createHttpError(500, "internal server Error"));
  }
};
export { createBook, updateBook, getBooks, getBookById, deleteBook };
