import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { UserApplication } from "../../application/UserApplication";
import { AuthApplication } from "../../application/AuthApplication";
import { loadLoginData } from "../util/auth-validation";
import { loadUserData } from "../util/user-validation";
import type { User } from "../../domain/User";

export class AuthController {

    private userApp: UserApplication;

    constructor(userApp: UserApplication) {
        this.userApp = userApp;
    }

    async register(req: Request, res: Response): Promise<Response> {
        try {
            const { name, email, password, status } = loadUserData(req.body);
            const user: Omit<User, "id"> = { name, email, password, status, role: "user" };
            const userId = await this.userApp.createUser(user);
            return res.status(201).json({ message: "Usuario registrado con éxito", userId });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async login(req: Request, res: Response): Promise<Response> {
        try {
            const { email, password } = loadLoginData(req.body);

            const user = await this.userApp.getUserByEmail(email);
            if (!user || user.status === 0)
                return res.status(401).json({ error: "Credenciales inválidas" });

            const passwordMatch = await bcrypt.compare(password, user.password);
            if (!passwordMatch)
                return res.status(401).json({ error: "Credenciales inválidas" });

            const token = AuthApplication.generateToken({
                id: user.id,
                email: user.email,
                role: user.role,
            });

            return res.status(200).json({ message: "Login exitoso", token });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }
}
