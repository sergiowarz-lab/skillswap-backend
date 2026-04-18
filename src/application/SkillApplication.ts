import type { Skill } from "../domain/Skill";
import type { SkillPort, SkillFilters } from "../domain/SkillPort";

export class SkillApplication {

    constructor(private port: SkillPort) {}

    async createSkill(skill: Omit<Skill, "id">): Promise<number> {
        return this.port.createSkill(skill);
    }

    async updateSkill(id: number, skill: Partial<Skill>, requesterId: number): Promise<boolean> {
        const existing = await this.port.getSkillById(id);
        if (!existing) throw new Error("Habilidad no encontrada");
        if (existing.userId !== requesterId) throw new Error("No tienes permiso para modificar esta habilidad");
        return this.port.updateSkill(id, skill);
    }

    async deleteSkill(id: number, requesterId: number): Promise<boolean> {
        const existing = await this.port.getSkillById(id);
        if (!existing) throw new Error("Habilidad no encontrada");
        if (existing.userId !== requesterId) throw new Error("No tienes permiso para eliminar esta habilidad");
        return this.port.deleteSkill(id);
    }

    async getSkillById(id: number): Promise<Skill | null> {
        return this.port.getSkillById(id);
    }

    async getAllSkills(filters?: SkillFilters): Promise<Skill[]> {
        return this.port.getAllSkills(filters);
    }

    async getSkillsByUser(userId: number): Promise<Skill[]> {
        return this.port.getSkillsByUser(userId);
    }
}
