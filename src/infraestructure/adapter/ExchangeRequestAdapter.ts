import { Repository } from "typeorm";
import type { ExchangeRequest as ExchangeDomain, ExchangeStatus } from "../../domain/ExchangeRequest";
import type { ExchangeRequestPort } from "../../domain/ExchangeRequestPort";
import { ExchangeRequest as ExchangeEntity } from "../entities/ExchangeRequest";
import { AppDataSource } from "../config/data-base";

export class ExchangeRequestAdapter implements ExchangeRequestPort {

    private repo: Repository<ExchangeEntity>;

    constructor() {
        this.repo = AppDataSource.getRepository(ExchangeEntity);
    }

    private toDomain(e: ExchangeEntity): ExchangeDomain {
        return {
            id: e.id_request,
            requesterId: e.requester_id,
            receiverId: e.receiver_id,
            skillId: e.skill_id,
            status: e.status_request as ExchangeStatus,
            active: e.active_request,
            createdAt: e.created_at,
        };
    }

    async createRequest(request: Omit<ExchangeDomain, "id" | "createdAt">): Promise<number> {
        const entity = new ExchangeEntity();
        entity.requester_id = request.requesterId;
        entity.receiver_id = request.receiverId;
        entity.skill_id = request.skillId;
        entity.status_request = request.status;
        entity.active_request = request.active;
        const saved = await this.repo.save(entity);
        return saved.id_request;
    }

    async updateStatus(id: number, status: ExchangeStatus): Promise<boolean> {
        const entity = await this.repo.findOne({ where: { id_request: id } });
        if (!entity) return false;
        entity.status_request = status;
        await this.repo.save(entity);
        return true;
    }

    async deleteRequest(id: number): Promise<boolean> {
        const entity = await this.repo.findOne({ where: { id_request: id } });
        if (!entity) return false;
        entity.active_request = 0;
        await this.repo.save(entity);
        return true;
    }

    async getRequestById(id: number): Promise<ExchangeDomain | null> {
        const entity = await this.repo.findOne({ where: { id_request: id } });
        return entity ? this.toDomain(entity) : null;
    }

    async getRequestsByUser(userId: number): Promise<ExchangeDomain[]> {
        const entities = await this.repo.find({ where: { requester_id: userId, active_request: 1 } });
        return entities.map(e => this.toDomain(e));
    }

    async getReceivedRequests(userId: number): Promise<ExchangeDomain[]> {
        const entities = await this.repo.find({ where: { receiver_id: userId, active_request: 1 } });
        return entities.map(e => this.toDomain(e));
    }
}
