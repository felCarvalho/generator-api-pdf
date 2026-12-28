CREATE TYPE "weekDay" AS ENUM('segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira');--> statement-breakpoint
ALTER TABLE "item_pdf" ADD COLUMN "weekDay" "weekDay";--> statement-breakpoint
ALTER TABLE "item_pdf" DROP COLUMN "weekday";--> statement-breakpoint
ALTER TABLE "observation_pdf" ALTER COLUMN "title" SET DEFAULT 'Sem observações';--> statement-breakpoint
ALTER TABLE "observation_pdf" ALTER COLUMN "title" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "pdf" ALTER COLUMN "created_at" SET DEFAULT now();