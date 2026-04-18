import type { Category } from "../domain/Category";
import type { CategoryPort } from "../domain/CategoryPort";

export class CategoryApplication {

    constructor(private port: CategoryPort) {}

    async createCategory(category: Omit<Category, "id">): Promise<number> {
        return this.port.createCategory(category);
    }

    async updateCategory(id: number, category: Partial<Category>): Promise<boolean> {
        const existing = await this.port.getCategoryById(id);
        if (!existing) throw new Error("Categoría no encontrada");
        return this.port.updateCategory(id, category);
    }

    async deleteCategory(id: number): Promise<boolean> {
        const existing = await this.port.getCategoryById(id);
        if (!existing) throw new Error("Categoría no encontrada");
        return this.port.deleteCategory(id);
    }

    async getCategoryById(id: number): Promise<Category | null> {
        return this.port.getCategoryById(id);
    }

    async getAllCategories(): Promise<Category[]> {
        return this.port.getAllCategories();
    }
}
