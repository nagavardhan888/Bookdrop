import express from "express";
import { createBook } from "./booksController.ts";
import multer from "multer";
import path from "node:path";
import accessToken from '../middlewares/authenticate.ts'
const bookRouter = express.Router();

const upload = multer({
 dest: path.resolve(process.cwd(), "public/data/uploads"),
  limits: { fileSize: 3e7 },
});

bookRouter.post(
  "/createBook",accessToken,
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "file", maxCount: 1 },
  ]),
  createBook,
);

export default bookRouter;
