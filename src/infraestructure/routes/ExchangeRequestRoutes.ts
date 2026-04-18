import { Router } from "express";
import { ExchangeRequestAdapter } from "../adapter/ExchangeRequestAdapter";
import { ExchangeRequestApplication } from "../../application/ExchangeRequestApplication";
import { ExchangeRequestController } from "../controller/ExchangeRequestController";
import { authenticateToken } from "../web/authMiddleware";

const router = Router();
const controller = new ExchangeRequestController(
    new ExchangeRequestApplication(new ExchangeRequestAdapter())
);

// Todas las rutas de solicitudes requieren autenticación
router.post("/", authenticateToken, async (req, res) => {
    await controller.sendRequest(req, res);
});

router.get("/sent", authenticateToken, async (req, res) => {
    await controller.getMyRequests(req, res);
});

router.get("/received", authenticateToken, async (req, res) => {
    await controller.getReceivedRequests(req, res);
});

router.patch("/:id/status", authenticateToken, async (req, res) => {
    await controller.respondRequest(req, res);
});

router.delete("/:id", authenticateToken, async (req, res) => {
    await controller.deleteRequest(req, res);
});

export default router;
