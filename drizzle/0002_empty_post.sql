ALTER TABLE "profile" ALTER COLUMN "hours_per_week" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "profile" ALTER COLUMN "target_phase" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "profile" ALTER COLUMN "started_at" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "profile" ALTER COLUMN "started_at" DROP NOT NULL;