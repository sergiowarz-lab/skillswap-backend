import type { ExchangeRequest, ExchangeStatus } from "./ExchangeRequest";

export interface ExchangeRequestPort {
    createRequest(request: Omit<ExchangeRequest, "id" | "createdAt">): Promise<number>;
    updateStatus(id: number, status: ExchangeStatus): Promise<boolean>;
    deleteRequest(id: number): Promise<boolean>;
    getRequestById(id: number): Promise<ExchangeRequest | null>;
    getRequestsByUser(userId: number): Promise<ExchangeRequest[]>;
    getReceivedRequests(userId: number): Promise<ExchangeRequest[]>;
}
