import type { Request, Response } from "express";
import { CategoryApplication } from "../../application/CategoryApplication";
import { loadCategoryData, loadUpdateCategoryData } from "../util/category-validation";

export class CategoryController {

    constructor(private app: CategoryApplication) {}

    async createCategory(req: Request, res: Response): Promise<Response> {
        try {
            const data = loadCategoryData(req.body);
            const id = await this.app.createCategory(data);
            return res.status(201).json({ message: "Categoría creada con éxito", id });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async getAllCategories(_req: Request, res: Response): Promise<Response> {
        try {
            const categories = await this.app.getAllCategories();
            return res.status(200).json(categories);
        } catch (error) {
            return res.status(500).json({ error: "Error al obtener categorías" });
        }
    }

    async getCategoryById(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const category = await this.app.getCategoryById(id);
            if (!category) return res.status(404).json({ error: "Categoría no encontrada" });
            return res.status(200).json(category);
        } catch (error) {
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async updateCategory(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const data = loadUpdateCategoryData(req.body);
            const updated = await this.app.updateCategory(id, data);
            if (!updated) return res.status(404).json({ error: "Categoría no encontrada" });
            return res.status(200).json({ message: "Categoría actualizada con éxito" });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async deleteCategory(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const deleted = await this.app.deleteCategory(id);
            if (!deleted) return res.status(404).json({ error: "Categoría no encontrada" });
            return res.status(200).json({ message: "Categoría desactivada con éxito" });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }
}
