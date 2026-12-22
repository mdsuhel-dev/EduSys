import { Request, Response, NextFunction, RequestHandler } from 'express';
import type { ApiResponse } from '@saas/shared';

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public message: string
  ) {
    super(message);
  }
}

export interface RouteContext<TBody = unknown, TParams = Record<string, string>> {
  body: TBody;
  params: TParams;
  cookies: Record<string, string>;
  setCookie: (name: string, value: string, maxAgeMs?: number) => void;
  clearCookie: (name: string) => void;
}

/**
 * Type-safe HTTP boundary wrapper (mirrors frontend `request<TResponse, TBody>`).
 * Keeps Express req/res completely isolated inside the `api/` folder.
 */
export function defineEndpoint<
  TResponse,
  TBody = unknown,
  TParams = Record<string, string>
>(
  fn: (ctx: RouteContext<TBody, TParams>) => Promise<ApiResponse<TResponse>>
): RequestHandler {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await fn({
        body: req.body as TBody,
        params: req.params as TParams,
        cookies: req.cookies || {},
        setCookie: (name, value, maxAgeMs = 7 * 24 * 60 * 60 * 1000) => {
          res.cookie(name, value, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: maxAgeMs,
          });
        },
        clearCookie: (name) => res.clearCookie(name),
      });

      const status = result.success ? 200 : 400;
      res.status(status).json(result);
    } catch (err) {
      next(err);
    }
  };
}
