import express from 'express';
import { register } from './userController.ts'
import { getDefaultAutoSelectFamily } from 'node:net';

const userRouter = express.Router();

userRouter.post('/register',register)

export default userRouter