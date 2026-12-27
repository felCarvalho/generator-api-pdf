import { Controller, Post, StreamableFile } from '@nestjs/common';
import { PdfGenerator } from './app.service.js';

@Controller('pdf')
export class AppController {
  constructor(private readonly pdfGenerator: PdfGenerator) {}

  @Post()
  create(): void {}
}
