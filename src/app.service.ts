import { Injectable, NotFoundException, StreamableFile } from '@nestjs/common';
import type { ReadableStream as NodeWebReadableStream } from 'node:stream/web';
import { Readable } from 'node:stream';
import puppeteer from 'puppeteer';

@Injectable()
export class PdfGenerator {
  constructor() {}

  async saveInfoPdf(data: unknown) {}
}
