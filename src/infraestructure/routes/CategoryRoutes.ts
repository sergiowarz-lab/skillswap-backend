import { Router } from "express";
import { CategoryAdapter } from "../adapter/CategoryAdapter";
import { CategoryApplication } from "../../application/CategoryApplication";
import { CategoryController } from "../controller/CategoryController";
import { authenticateToken } from "../web/authMiddleware";
import { requireAdmin } from "../web/adminMiddleware";

const router = Router();
const controller = new CategoryController(new CategoryApplication(new CategoryAdapter()));

router.get("/", async (req, res) => {
    await controller.getAllCategories(req, res);
});

router.get("/:id", async (req, res) => {
    await controller.getCategoryById(req, res);
});

router.post("/", authenticateToken, requireAdmin, async (req, res) => {
    await controller.createCategory(req, res);
});

router.put("/:id", authenticateToken, requireAdmin, async (req, res) => {
    await controller.updateCategory(req, res);
});

router.delete("/:id", authenticateToken, requireAdmin, async (req, res) => {
    await controller.deleteCategory(req, res);
});

export default router;
