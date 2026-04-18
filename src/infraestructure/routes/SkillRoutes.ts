import { Router } from "express";
import { SkillAdapter } from "../adapter/SkillAdapter";
import { SkillApplication } from "../../application/SkillApplication";
import { SkillController } from "../controller/SkillController";
import { authenticateToken } from "../web/authMiddleware";

const router = Router();
const controller = new SkillController(new SkillApplication(new SkillAdapter()));

// Rutas públicas (búsqueda/consulta)
router.get("/", async (req, res) => {
    await controller.getAllSkills(req, res);
});

router.get("/me", authenticateToken, async (req, res) => {
    await controller.getMySkills(req, res);
});

router.get("/:id", async (req, res) => {
    await controller.getSkillById(req, res);
});

// Rutas protegidas
router.post("/", authenticateToken, async (req, res) => {
    await controller.createSkill(req, res);
});

router.put("/:id", authenticateToken, async (req, res) => {
    await controller.updateSkill(req, res);
});

router.delete("/:id", authenticateToken, async (req, res) => {
    await controller.deleteSkill(req, res);
});

export default router;
