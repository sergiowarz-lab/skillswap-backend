import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { User } from "../entities/User";
import envs from "../config/environment-vars";

dotenv.config();
export const AppDataSource = new DataSource({
  type: "postgres",
  host: envs.DB_HOST,
  port: Number(envs.DB_PORT),
  username: envs.DB_USER,
  password: envs.DB_PASSWORD,
  database: envs.DB_NAME,
  schema: "users",
  synchronize: false,
  logging: true,
  entities:[User],
});

//conectar a la DB
export const connectDB = async ()=>{

    try {
        
        await AppDataSource.initialize();
        console.log("Conectado a Postgres");
    } catch (error) {
        console.error("Error al conectar la DB", error);
        process.exit(1);
        
    }
} 