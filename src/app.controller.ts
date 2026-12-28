import { Body, Controller, Post, StreamableFile } from "@nestjs/common";
import { InfoPdfGeneratorService } from "./app.service.js";
import { createInfPdfschema, type CreateInfPdfDto } from "./dto/dto.js";

@Controller("pdf")
export class AppController {
    constructor(private readonly pdfGenerator: InfoPdfGeneratorService) {}

    @Post("create")
    async create(
        @Body({ schema: createInfPdfschema }) createInfPdf: CreateInfPdfDto,
    ) {
        return await this.pdfGenerator.saveInfoPdf(createInfPdf);
    }
}
