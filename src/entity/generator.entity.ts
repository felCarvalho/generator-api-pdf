import {
    date,
    pgEnum,
    pgTable,
    text,
    timestamp,
    uuid,
} from "drizzle-orm/pg-core";
import { defineRelations } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";

export const weekDayEnum = pgEnum("weekDay", [
    "segunda-feira",
    "terça-feira",
    "quarta-feira",
    "quinta-feira",
    "sexta-feira",
]);

export const pdf = pgTable("pdf", {
    id: uuid("pdf_id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    subTitle: text("sub-title").notNull(),
    description: text().default("Sem descrição"),
    director: text("director").notNull(),
    deputyDirector: text("deputy_director").default("Sem vice-diretor(a)"),
    congregation: text("congregation").default(
        "Igreja Adventista do Sétimo Dia",
    ),
    department: text("department").notNull(),
    createdAt: timestamp("created_at", {
        withTimezone: true,
    }).defaultNow(),
    updatedAt: timestamp("update_at", {
        withTimezone: true,
    }).$onUpdate(() => new Date()),
    deletedAt: timestamp("deleted_at", {
        withTimezone: true,
    }),
});

export type Pdf = typeof pdf.$inferSelect;
export type NewPdf = typeof pdf.$inferInsert;

export const itemPdf = pgTable("item_pdf", {
    id: uuid("itemPdf_id").defaultRandom().primaryKey(),
    pdfId: uuid("pdf_id")
        .notNull()
        .references(() => pdf.id, { onDelete: "cascade" }),
    weekDay: weekDayEnum(),
    date: date(),
    name: text("name").default("Indefinido"),
    createdAt: timestamp("created_at", {
        withTimezone: true,
    }).defaultNow(),
    updatedAt: timestamp("update_at", {
        withTimezone: true,
    }).$onUpdate(() => new Date()),
    deletedAt: timestamp("deleted_at", {
        withTimezone: true,
    }),
});

export type ItenPdf = typeof itemPdf.$inferSelect;
export type NewItenPdf = typeof itemPdf.$inferInsert;

export const observationPdf = pgTable("observation_pdf", {
    id: uuid("observation_id").defaultRandom().primaryKey(),
    pdfId: uuid("pdf_id")
        .notNull()
        .references(() => pdf.id, { onDelete: "cascade" }),
    title: text("title").default("Sem observações"),
    createdAt: timestamp("created_at", {
        withTimezone: true,
    }).defaultNow(),
    updatedAt: timestamp("update_at", {
        withTimezone: true,
    }).$onUpdate(() => new Date()),
    deletedAt: timestamp("deleted_at", {
        withTimezone: true,
    }),
});

export type ObservationPdf = typeof observationPdf.$inferSelect;
export type NewObservationPdf = typeof observationPdf.$inferInsert;

export const schema = { pdf, itemPdf, observationPdf };

export const relations = defineRelations(schema, (r) => ({
    pdf: {
        itemPdf: r.many.itemPdf(),
        observationPdf: r.many.observationPdf(),
    },
    itemPdf: {
        pdf: r.one.pdf({
            from: r.itemPdf.pdfId,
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

export type Database = NodePgDatabase<typeof relations>;
