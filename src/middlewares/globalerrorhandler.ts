import type { HttpError } from "http-errors";
import type { Request, Response, NextFunction } from "express";
import { config } from "../config/config.ts";

const globalerror = (
  err: HttpError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    status: statusCode,
    message: err.message,
    stack: config.env === "development" ? err.stack : "",
  });
};

export default globalerror;

