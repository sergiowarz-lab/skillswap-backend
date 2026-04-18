import jwt from "jsonwebtoken";
import "dotenv/config";

const JWT_SECRET = process.env.JWT_SECRET ?? "skillswapu_secret_key";

export class AuthApplication {
    static generateToken(payload: object): string {
        return jwt.sign(payload, JWT_SECRET, { expiresIn: "8h" });
    }

    static verifyToken(token: string): any {
        return jwt.verify(token, JWT_SECRET);
    }
};