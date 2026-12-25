import express from 'express';
import { createBook } from './booksControllet.ts';

const bookRouter = express.Router();

bookRouter.post('/create',createBook)


export default bookRouter