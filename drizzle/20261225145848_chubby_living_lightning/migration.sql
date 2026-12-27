CREATE TABLE "item_pdf" (
	"itemPdf_id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"pdf_id" uuid NOT NULL,
	"weekday" text NOT NULL,
	"date" date,
	"name" text DEFAULT 'Indefinido',
	"created_at" timestamp with time zone DEFAULT now(),
	"update_at" timestamp with time zone,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "observation_pdf" (
	"observation_id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"pdf_id" uuid NOT NULL,
	"title" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"update_at" timestamp with time zone,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "pdf" (
	"pdf_id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"title" text NOT NULL,
	"sub-title" text NOT NULL,
	"description" text DEFAULT 'Sem descrição',
	"director" text NOT NULL,
	"deputy_director" text DEFAULT 'Sem vice-diretor(a)',
	"congregation" text DEFAULT 'Igreja Adventista do Sétimo Dia',
	"department" text NOT NULL,
	"created_at" timestamp with time zone,
	"update_at" timestamp with time zone,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "item_pdf" ADD CONSTRAINT "item_pdf_pdf_id_pdf_pdf_id_fkey" FOREIGN KEY ("pdf_id") REFERENCES "pdf"("pdf_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "observation_pdf" ADD CONSTRAINT "observation_pdf_pdf_id_pdf_pdf_id_fkey" FOREIGN KEY ("pdf_id") REFERENCES "pdf"("pdf_id") ON DELETE CASCADE;