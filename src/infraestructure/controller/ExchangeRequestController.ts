import type { Request, Response } from "express";
import { ExchangeRequestApplication } from "../../application/ExchangeRequestApplication";
import { loadRequestData, loadStatusData } from "../util/exchange-validation";

export class ExchangeRequestController {

    constructor(private app: ExchangeRequestApplication) {}

    async sendRequest(req: Request, res: Response): Promise<Response> {
        try {
            const requesterId = (req as any).user.id;
            const { receiverId, skillId } = loadRequestData(req.body);
            const id = await this.app.sendRequest(requesterId, receiverId, skillId);
            return res.status(201).json({ message: "Solicitud enviada con éxito", id });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async respondRequest(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id);
            const userId = (req as any).user.id;
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const { status } = loadStatusData(req.body);
            await this.app.respondRequest(id, status, userId);
            return res.status(200).json({ message: `Solicitud ${status === "accepted" ? "aceptada" : "rechazada"} con éxito` });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async deleteRequest(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id);
            const userId = (req as any).user.id;
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            await this.app.deleteRequest(id, userId);
            return res.status(200).json({ message: "Solicitud eliminada con éxito" });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async getMyRequests(req: Request, res: Response): Promise<Response> {
        try {
            const userId = (req as any).user.id;
            const requests = await this.app.getMyRequests(userId);
            return res.status(200).json(requests);
        } catch (error) {
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async getReceivedRequests(req: Request, res: Response): Promise<Response> {
        try {
            const userId = (req as any).user.id;
            const requests = await this.app.getReceivedRequests(userId);
            return res.status(200).json(requests);
        } catch (error) {
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }
}
