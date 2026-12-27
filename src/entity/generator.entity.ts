import { date, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { defineRelations } from 'drizzle-orm';

export const pdf = pgTable('pdf', {
  id: uuid('pdf_id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  subTitle: text('sub-title').notNull(),
  description: text().default('Sem descrição'),
  director: text('director').notNull(),
  deputyDirector: text('deputy_director').default('Sem vice-diretor(a)'),
  congregation: text('congregation').default('Igreja Adventista do Sétimo Dia'),
  department: text('department').notNull(),
  createAt: timestamp('created_at', {
    withTimezone: true,
  }),
  updatedAt: timestamp('update_at', {
    withTimezone: true,
  }).$onUpdate(() => new Date()),
  deletedAt: timestamp('deleted_at', {
    withTimezone: true,
  }),
});

export type Pdf = typeof pdf.$inferSelect;
export type NewPdf = typeof pdf.$inferInsert;

export const itenPdf = pgTable('item_pdf', {
  id: uuid('itemPdf_id').defaultRandom().primaryKey(),
  pdfId: uuid('pdf_id')
    .notNull()
    .references(() => pdf.id, { onDelete: 'cascade' }),
  weekDay: text('weekday').notNull(),
  date: date(),
  name: text('name').default('Indefinido'),
  createAt: timestamp('created_at', {
    withTimezone: true,
  }).defaultNow(),
  updatedAt: timestamp('update_at', {
    withTimezone: true,
  }).$onUpdate(() => new Date()),
  deletedAt: timestamp('deleted_at', {
    withTimezone: true,
  }),
});

export type ItenPdf = typeof itenPdf.$inferSelect;
export type NewItenPdf = typeof itenPdf.$inferInsert;

export const observationPdf = pgTable('observation_pdf', {
  id: uuid('observation_id').defaultRandom().primaryKey(),
  pdfId: uuid('pdf_id')
    .notNull()
    .references(() => pdf.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  createAt: timestamp('created_at', {
    withTimezone: true,
  }).defaultNow(),
  updatedAt: timestamp('update_at', {
    withTimezone: true,
  }).$onUpdate(() => new Date()),
  deletedAt: timestamp('deleted_at', {
    withTimezone: true,
  }),
});

export type ObservationPdf = typeof observationPdf.$inferSelect;
export type NewObservationPdf = typeof observationPdf.$inferInsert;

export const schema = { pdf, itenPdf, observationPdf };

export const relations = defineRelations(schema, (r) => ({
  pdf: {
    itenPdf: r.many.itenPdf(),
    observationPdf: r.many.observationPdf(),
  },
  itenPdf: {
    pdf: r.one.pdf({
      from: r.itenPdf.pdfId,
      to: r.pdf.id,
    }),
  },
  observationPdf: {
    pdf: r.one.pdf({
      from: r.observationPdf.pdfId,
      to: r.pdf.id,
    }),
  },
}));
