import { Repository } from "typeorm";
import type { Category as CategoryDomain } from "../../domain/Category";
import { Category as CategoryEntity } from "../entities/Category";
import type { CategoryPort } from "../../domain/CategoryPort";
import { AppDataSource } from "../config/data-base";

export class CategoryAdapter implements CategoryPort {

    private repo: Repository<CategoryEntity>;

    constructor() {
        this.repo = AppDataSource.getRepository(CategoryEntity);
    }

    private toDomain(e: CategoryEntity): CategoryDomain {
        return {
            id: e.id_category,
            name: e.name_category,
            description: e.description_category,
            status: e.status_category,
        };
    }

    async createCategory(category: Omit<CategoryDomain, "id">): Promise<number> {
        const entity = new CategoryEntity();
        entity.name_category = category.name;
        entity.description_category = category.description;
        entity.status_category = category.status;
        const saved = await this.repo.save(entity);
        return saved.id_category;
    }

    async updateCategory(id: number, category: Partial<CategoryDomain>): Promise<boolean> {
        const existing = await this.repo.findOne({ where: { id_category: id } });
        if (!existing) return false;
        Object.assign(existing, {
            name_category: category.name ?? existing.name_category,
            description_category: category.description ?? existing.description_category,
            status_category: category.status ?? existing.status_category,
        });
        await this.repo.save(existing);
        return true;
    }

    async deleteCategory(id: number): Promise<boolean> {
        const existing = await this.repo.findOne({ where: { id_category: id } });
        if (!existing) return false;
        existing.status_category = 0;
        await this.repo.save(existing);
        return true;
    }

    async getCategoryById(id: number): Promise<CategoryDomain | null> {
        const entity = await this.repo.findOne({ where: { id_category: id } });
        return entity ? this.toDomain(entity) : null;
    }

    async getAllCategories(): Promise<CategoryDomain[]> {
        const entities = await this.repo.find({ where: { status_category: 1 } });
        return entities.map(e => this.toDomain(e));
    }
}
