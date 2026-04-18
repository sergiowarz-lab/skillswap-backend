import type { Skill } from "./Skill";

export interface SkillFilters {
    categoryId?: number;
    title?: string;
    availability?: boolean;
}

export interface SkillPort {
    createSkill(skill: Omit<Skill, "id">): Promise<number>;
    updateSkill(id: number, skill: Partial<Skill>): Promise<boolean>;
    deleteSkill(id: number): Promise<boolean>;
    getSkillById(id: number): Promise<Skill | null>;
    getAllSkills(filters?: SkillFilters): Promise<Skill[]>;
    getSkillsByUser(userId: number): Promise<Skill[]>;
}
