import express from "express";
import cors from "cors";
import userRoutes from "../routes/UserRoutes";
import authRoutes from "../routes/AuthRoutes";
import categoryRoutes from "../routes/CategoryRoutes";
import skillRoutes from "../routes/SkillRoutes";
import exchangeRoutes from "../routes/ExchangeRequestRoutes";

class App {

    private app: express.Application;

    constructor() {
        this.app = express();
        this.middlewares();
        this.routes();
    }

    private middlewares(): void {
        this.app.use(cors());
        this.app.use(express.json());
    }

    private routes(): void {
        this.app.use("/api/auth", authRoutes);
        this.app.use("/api/users", userRoutes);
        this.app.use("/api/categories", categoryRoutes);
        this.app.use("/api/skills", skillRoutes);
        this.app.use("/api/exchanges", exchangeRoutes);
    }

    getApp() {
        return this.app;
    }
}

export default new App().getApp();
