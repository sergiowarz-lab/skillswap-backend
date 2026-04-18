import { Repository } from "typeorm";
import type { Skill as SkillDomain } from "../../domain/Skill";
import type { SkillPort, SkillFilters } from "../../domain/SkillPort";
import { Skill as SkillEntity } from "../entities/Skill";
import { AppDataSource } from "../config/data-base";

export class SkillAdapter implements SkillPort {

    private repo: Repository<SkillEntity>;

    constructor() {
        this.repo = AppDataSource.getRepository(SkillEntity);
    }

    private toDomain(e: SkillEntity): SkillDomain {
        return {
            id: e.id_skill,
            title: e.title_skill,
            description: e.description_skill,
            categoryId: e.category_id,
            availability: e.availability_skill,
            userId: e.user_id,
            status: e.status_skill,
        };
    }

    async createSkill(skill: Omit<SkillDomain, "id">): Promise<number> {
        const entity = new SkillEntity();
        entity.title_skill = skill.title;
        entity.description_skill = skill.description;
        entity.category_id = skill.categoryId;
        entity.availability_skill = skill.availability;
        entity.user_id = skill.userId;
        entity.status_skill = skill.status;
        const saved = await this.repo.save(entity);
        return saved.id_skill;
    }

    async updateSkill(id: number, skill: Partial<SkillDomain>): Promise<boolean> {
        const existing = await this.repo.findOne({ where: { id_skill: id } });
        if (!existing) return false;
        Object.assign(existing, {
            title_skill: skill.title ?? existing.title_skill,
            description_skill: skill.description ?? existing.description_skill,
            category_id: skill.categoryId ?? existing.category_id,
            availability_skill: skill.availability ?? existing.availability_skill,
            status_skill: skill.status ?? existing.status_skill,
        });
        await this.repo.save(existing);
        return true;
    }

    async deleteSkill(id: number): Promise<boolean> {
        const existing = await this.repo.findOne({ where: { id_skill: id } });
        if (!existing) return false;
        existing.status_skill = 0;
        await this.repo.save(existing);
        return true;
    }

    async getSkillById(id: number): Promise<SkillDomain | null> {
        const entity = await this.repo.findOne({ where: { id_skill: id, status_skill: 1 } });
        return entity ? this.toDomain(entity) : null;
    }

    async getAllSkills(filters?: SkillFilters): Promise<SkillDomain[]> {
        const query = this.repo.createQueryBuilder("skill")
            .where("skill.status_skill = :status", { status: 1 });

        if (filters?.categoryId)
            query.andWhere("skill.category_id = :categoryId", { categoryId: filters.categoryId });

        if (filters?.title)
            query.andWhere("skill.title_skill ILIKE :title", { title: `%${filters.title}%` });

        if (filters?.availability !== undefined)
            query.andWhere("skill.availability_skill = :availability", { availability: filters.availability });

        const entities = await query.getMany();
        return entities.map(e => this.toDomain(e));
    }

    async getSkillsByUser(userId: number): Promise<SkillDomain[]> {
        const entities = await this.repo.find({ where: { user_id: userId, status_skill: 1 } });
        return entities.map(e => this.toDomain(e));
    }
}
