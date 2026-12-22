import { API_ROUTES } from "@saas/shared";
import { Request, Response, Router } from "express";
import { authController } from "./auth.controller.js";

const authRoute = Router();

authRoute.post(API_ROUTES.AUTH.LOGIN, async (req: Request, res: Response) => {
  const result = await authController.login(req.body);
  console.log(result)
  res.json(result);
});
