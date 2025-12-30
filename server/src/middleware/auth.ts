import { Request, Response, NextFunction } from "express"

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  // Very small demo middleware that reads role from header
  const role = (req.headers["x-user-role"] as string) || "guest"
  const userId = (req.headers["x-user-id"] as string) || "anonymous"
  ;(req as any).user = { role, userId }
  next()
}

export function requireRole(role: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user
    if (!user || user.role !== role) return res.status(403).json({ error: "forbidden" })
    next()
  }
}
