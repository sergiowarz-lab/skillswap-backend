export type ExchangeStatus = "pending" | "accepted" | "rejected";

export interface ExchangeRequest {
    id: number;
    requesterId: number;
    receiverId: number;
    skillId: number;
    status: ExchangeStatus;
    active: number;
    createdAt: Date;
}
