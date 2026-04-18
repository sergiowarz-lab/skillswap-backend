import type { Request, Response, NextFunction } from "express";

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
    const user = (req as any).user;
    if (!user || user.role !== "admin") {
        res.status(403).json({ error: "Acceso restringido a administradores" });
        return;
    }
    next();
}
