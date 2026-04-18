import type { Request, Response } from "express";
import { SkillApplication } from "../../application/SkillApplication";
import { loadSkillData, loadUpdateSkillData } from "../util/skill-validation";

export class SkillController {

    constructor(private app: SkillApplication) {}

    async createSkill(req: Request, res: Response): Promise<Response> {
        try {
            const userId = (req as any).user.id;
            const data = loadSkillData(req.body);
            const id = await this.app.createSkill({ ...data, userId });
            return res.status(201).json({ message: "Habilidad creada con éxito", id });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async getAllSkills(req: Request, res: Response): Promise<Response> {
        try {
            const { categoryId, title, availability } = req.query;
            const filters = {
                categoryId: categoryId ? Number(categoryId) : undefined,
                title: title ? String(title) : undefined,
                availability: availability !== undefined ? availability === "true" : undefined,
            };
            const skills = await this.app.getAllSkills(filters);
            return res.status(200).json(skills);
        } catch (error) {
            return res.status(500).json({ error: "Error al obtener habilidades" });
        }
    }

    async getSkillById(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const skill = await this.app.getSkillById(id);
            if (!skill) return res.status(404).json({ error: "Habilidad no encontrada" });
            return res.status(200).json(skill);
        } catch (error) {
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async getMySkills(req: Request, res: Response): Promise<Response> {
        try {
            const userId = (req as any).user.id;
            const skills = await this.app.getSkillsByUser(userId);
            return res.status(200).json(skills);
        } catch (error) {
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async updateSkill(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id);
            const requesterId = (req as any).user.id;
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const data = loadUpdateSkillData(req.body);
            await this.app.updateSkill(id, data, requesterId);
            return res.status(200).json({ message: "Habilidad actualizada con éxito" });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async deleteSkill(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id);
            const requesterId = (req as any).user.id;
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            await this.app.deleteSkill(id, requesterId);
            return res.status(200).json({ message: "Habilidad eliminada con éxito" });
        } catch (error) {
            if (error instanceof Error)
                return res.status(400).json({ error: error.message });
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }
}
