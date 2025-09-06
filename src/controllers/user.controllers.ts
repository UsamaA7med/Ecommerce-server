import { NextFunction, Request, Response } from "express";
import asyncMiddleware from "../middlewares/async.middleware";
import GenerateError from "../utils/generateError";
import { prisma } from "../lib/prisma";
export const signUp = asyncMiddleware(async (req: Request, res: Response,next: NextFunction) => {

  const existingUser = await prisma.user.findUnique({
    where: {
      email: req.body.email,
    },
  })
  if (existingUser) return next(new GenerateError("User already exists", 400, "error"));
  const user = await prisma.user.create({
    data: {
      ...req.body
    },
  });
  res.status(200).json({
    message: "User created successfully",
    status: "success",
    data: user,
  });
});
