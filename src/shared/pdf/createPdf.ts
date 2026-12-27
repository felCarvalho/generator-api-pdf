import { Injectable, NotFoundException, StreamableFile } from '@nestjs/common';
import type { ReadableStream as NodeWebReadableStream } from 'node:stream/web';
import { Readable } from 'node:stream';
import puppeteer from 'puppeteer';
import { headHtml } from '../stylePdf/head.js';
import { mainHtml } from '../stylePdf/body.main.js';
import { headerHtml } from '../stylePdf/body.header.js';
import { footerHtml } from '../stylePdf/body.footer.js';

@Injectable()
export class PdfGenerator {
  constructor() {}

  async createPdf(data: unknown, header: string, main: string, footer: string) {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    await page.setContent(
      headHtml('', headerHtml(header), mainHtml(main), footerHtml(footer)),
      { waitUntil: 'load' },
    );

    const webStream = await page.createPDFStream({
      format: 'A4',
      printBackground: true,
    });

    const stream = Readable.fromWeb(
      webStream as unknown as NodeWebReadableStream<Uint8Array>,
    );

    stream.on('close', () => void browser.close());
    return new StreamableFile(stream, {
      type: 'application/pdf',
    });
  }
}
