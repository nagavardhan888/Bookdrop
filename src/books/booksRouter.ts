import express from "express";
import { createBook,updateBook,getBooks,getBookById,deleteBook } from "./booksController.ts";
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

bookRouter.patch(
  "/updateBook/:id",accessToken,
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "file", maxCount: 1 },
  ]),
  updateBook,
);

bookRouter.get(
  "/",accessToken,
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "file", maxCount: 1 },
  ]),
  getBooks,
);
bookRouter.get(
  "/:id",accessToken,
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "file", maxCount: 1 },
  ]),
  getBookById,
);

bookRouter.delete(
  "/:id",accessToken,
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "file", maxCount: 1 },
  ]),
  deleteBook,
);

export default bookRouter;
