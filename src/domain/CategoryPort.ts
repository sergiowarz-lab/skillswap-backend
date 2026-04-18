import type { Category } from "./Category";

export interface CategoryPort {
    createCategory(category: Omit<Category, "id">): Promise<number>;
    updateCategory(id: number, category: Partial<Category>): Promise<boolean>;
    deleteCategory(id: number): Promise<boolean>;
    getCategoryById(id: number): Promise<Category | null>;
    getAllCategories(): Promise<Category[]>;
}
