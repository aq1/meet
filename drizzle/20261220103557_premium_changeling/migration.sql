ALTER TABLE "auth_user" ALTER COLUMN "personal_link" DROP DEFAULT;--> statement-breakpoint
UPDATE "auth_user" SET personal_link = concat("id"::text, '-', "name");
ALTER TABLE "auth_user" ADD CONSTRAINT "auth_user_personal_link_key" UNIQUE("personal_link");
