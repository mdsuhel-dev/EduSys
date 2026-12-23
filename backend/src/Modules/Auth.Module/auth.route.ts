import { API_ROUTES } from "@saas/shared";
import { Request, Response, NextFunction, Router } from "express";
import { authController } from "./auth.controller.js";

const authRoute = Router();

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

authRoute.post(API_ROUTES.AUTH.LOGIN, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { user, token } = await authController.login(req.body);
    res.cookie("token", token, COOKIE_OPTIONS);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
});

authRoute.post(API_ROUTES.AUTH.SIGNUP, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { user, token } = await authController.signup(req.body);
    res.cookie("token", token, COOKIE_OPTIONS);
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
});

authRoute.get(API_ROUTES.AUTH.ME, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
    const { user, token: refreshedToken } = await authController.getMe(token);
    res.cookie("token", refreshedToken, COOKIE_OPTIONS);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
});

authRoute.post(API_ROUTES.AUTH.VERIFYMail, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
    const { user, token: refreshedToken } = await authController.verifyMaile(req.body.otp,token);
    res.cookie("token", refreshedToken, COOKIE_OPTIONS);
    res.status(200).json({ success: true, data: user });
   
  } catch (error) {
    next(error);
  }
});

authRoute.get(API_ROUTES.AUTH.SENDMAIL, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
    const { user, token: refreshedToken } = await authController.sendMail(token);
    res.cookie("token", refreshedToken, COOKIE_OPTIONS);
    res.status(200).json({ success: true, data: user });
   
  } catch (error) {
    next(error);
  }
});

export default authRoute;
