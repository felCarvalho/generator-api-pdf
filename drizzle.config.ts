import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

const url = process.env.POSTGRES_URL;

if (!url) {
  throw new Error('Defina DATABASE_URL ou POSTGRES_URL no .env');
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/entity/generator.entity.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.POSTGRES_URL!,
  },
});
