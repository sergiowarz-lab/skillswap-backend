import { Router } from "express";
import { UserAdapter } from "../adapter/UserAdapter";
import { UserApplication } from "../../application/UserApplication";
import { AuthController } from "../controller/AuthController";

const router = Router();

const userAdapter = new UserAdapter();
const userApp = new UserApplication(userAdapter);
const authController = new AuthController(userApp);

router.post("/register", async (req, res) => {
    try {
        await authController.register(req, res);
    } catch (error) {
        res.status(500).json({ error: "Error en el registro" });
    }
});

router.post("/login", async (req, res) => {
    try {
        await authController.login(req, res);
    } catch (error) {
        res.status(500).json({ error: "Error en el login" });
    }
});

export default router;
