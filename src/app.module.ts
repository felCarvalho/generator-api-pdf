import { Module } from "@nestjs/common";
import { AppController } from "./app.controller.js";
import { InfoPdfGeneratorService } from "./app.service.js";
import { DrizzleModule } from "@nestjs/drizzle";
import { drizzle } from "drizzle-orm/node-postgres";
import { relations } from "./entity/generator.entity.js";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { PdfGeneratorInfra } from "./shared/pdf/createPdf.js";
import "dotenv/config";

const url = process.env.POSTGRES_URL;

if (!url) {
    throw new Error("Defina DATABASE_URL ou POSTGRES_URL no .env");
}

@Module({
    imports: [
        DrizzleModule.forRootAsync({
            useFactory: async () => {
                const pool = new Pool({
                    connectionString: process.env.POSTGRES_URL!,
                });
                const db = drizzle({ client: pool, relations });
                await migrate(db, { migrationsFolder: "./drizzle" });
                return { db };
            },
        }),
    ],
    controllers: [AppController],
    providers: [InfoPdfGeneratorService],
})
export class AppModule {}
