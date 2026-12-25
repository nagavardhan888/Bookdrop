import Express from "express";
import type { Request, Response, NextFunction } from "express";
import globalerror from "../middlewares/globalerrorhandler.ts";
import CreateHttpError from "http-errors";
import userModel from "./userModel.ts";
import createHttpError from "http-errors";
import bcrypt from "bcrypt";
import { config } from "../config/config.ts";
import jwt from "jsonwebtoken";

///register route
const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      const createError = CreateHttpError(400, "the fields are required");
      next(createError);
      return;
    }
  } catch (err) {
    return next(createHttpError(500, "error while getting user"));
  }

  const user = await userModel.findOne({ email });
  if (user) {
    const errors = createHttpError(400, "user already exists");
    return next(errors);
  }
  const hashedpass = await bcrypt.hash(password, 10);
  let newUsers;
  try {
    newUsers = await userModel.create({
      name: name,
      email: email,
      password: hashedpass,
    });
  } catch (err) {
    return next(createHttpError(500, "error in creating user"));
  }

  try {
    const token = jwt.sign({ id: newUsers._id }, config.JWT_SECRET as string, {
      expiresIn: "1h",
    });

    res.status(201).json({
      message: "user registered successfully",
      accessToken: token,
    });
  } catch (err) {
    return next(createHttpError(500, "error in signing reigster token"));
  }
};

///login route
const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      const createError = CreateHttpError(400, "the fields are required");
      next(createError);
      return;
    }
  } catch (err) {
    return next(createHttpError(500, "error while getting user"));
  }

  const user = await userModel.findOne({ email });

  if (!user) {
    const errors = createHttpError(404, "user didnot exists please register");
    return next(errors);
  }
  const comparePass = await bcrypt.compare(password, user.password);
  if (!comparePass) {
    return next(createHttpError(401, "unauthroized"));
  }

  try{
    const token = jwt.sign({ id: user._id }, config.JWT_SECRET as string, {
      expiresIn: "1h",
    });
   res.status(201).json({
      message: "user login successfull",
      accessToken: token,
    });
  }catch(err){
    return next(createHttpError(500,'Error in token signing'))
  }

};

export { registerUser, loginUser };
