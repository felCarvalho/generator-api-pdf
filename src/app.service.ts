import { Injectable, NotFoundException, StreamableFile } from "@nestjs/common";
import type { ReadableStream as NodeWebReadableStream } from "node:stream/web";
import { Readable } from "node:stream";
import puppeteer from "puppeteer";
import { CreateInfPdfDto, createInfPdfschema } from "./dto/dto.js";
import { InjectDrizzle } from "@nestjs/drizzle";
import {
    itemPdf,
    observationPdf,
    pdf,
    type Database,
} from "./entity/generator.entity.js";
import { PdfGeneratorInfra } from "./shared/pdf/createPdf.js";

@Injectable()
export class InfoPdfGeneratorService {
    constructor(
        @InjectDrizzle()
        private readonly db: Database,
    ) {}

    async saveInfoPdf(data: CreateInfPdfDto) {
        const validInfoPdfSchema = createInfPdfschema.safeParse(data);

        if (!validInfoPdfSchema.success) {
            return validInfoPdfSchema.error;
        }

        try {
            await this.db.transaction(async (tx) => {
                const [pdfId] = await tx
                    .insert(pdf)
                    .values({
                        title: data.title,
                        subTitle: data.subtitle,
                        description: data.description,
                        director: data.director,
                        deputyDirector: data.deputyDirector,
                        congregation: data.congregation,
                        department: data.department,
                    })
                    .onConflictDoNothing()
                    .returning();

                await tx
                    .insert(itemPdf)
                    .values({
                        pdfId: pdfId.id,
                        weekDay: data.weekDay,
                        date: data.date,
                        name: data.name,
                    })
                    .onConflictDoNothing();

                await tx.insert(observationPdf).values({
                    pdfId: pdfId.id,
                    title: data.titleObervation,
                });
            });
        } catch (e) {
            console.error(e);
            throw e;
        }
    }
}
