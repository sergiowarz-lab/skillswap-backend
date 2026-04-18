import type { ExchangeRequest, ExchangeStatus } from "../domain/ExchangeRequest";
import type { ExchangeRequestPort } from "../domain/ExchangeRequestPort";

export class ExchangeRequestApplication {

    constructor(private port: ExchangeRequestPort) {}

    async sendRequest(requesterId: number, receiverId: number, skillId: number): Promise<number> {
        if (requesterId === receiverId)
            throw new Error("No puedes enviarte una solicitud a ti mismo");
        return this.port.createRequest({ requesterId, receiverId, skillId, status: "pending", active: 1 });
    }

    async respondRequest(id: number, status: ExchangeStatus, userId: number): Promise<boolean> {
        const request = await this.port.getRequestById(id);
        if (!request) throw new Error("Solicitud no encontrada");
        if (request.receiverId !== userId) throw new Error("No tienes permiso para responder esta solicitud");
        if (request.status !== "pending") throw new Error("Esta solicitud ya fue respondida");
        return this.port.updateStatus(id, status);
    }

    async deleteRequest(id: number, userId: number): Promise<boolean> {
        const request = await this.port.getRequestById(id);
        if (!request) throw new Error("Solicitud no encontrada");
        if (request.requesterId !== userId) throw new Error("No tienes permiso para eliminar esta solicitud");
        return this.port.deleteRequest(id);
    }

    async getMyRequests(userId: number): Promise<ExchangeRequest[]> {
        return this.port.getRequestsByUser(userId);
    }

    async getReceivedRequests(userId: number): Promise<ExchangeRequest[]> {
        return this.port.getReceivedRequests(userId);
    }

    async getRequestById(id: number): Promise<ExchangeRequest | null> {
        return this.port.getRequestById(id);
    }
}
