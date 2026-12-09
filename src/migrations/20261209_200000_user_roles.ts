import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * A user can have several roles (e.g. editor + recruiter): the single "role" column becomes the
 * "roles" list. Every user keeps the role they had.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DO $$ BEGIN
    CREATE TYPE "public"."enum_users_roles" AS ENUM('admin', 'editor', 'recruiter');
  EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  CREATE TABLE IF NOT EXISTS "users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  ALTER TABLE "users_roles" DROP CONSTRAINT IF EXISTS "users_roles_parent_fk";
  ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX IF NOT EXISTS "users_roles_order_idx" ON "users_roles" USING btree ("order");
  CREATE INDEX IF NOT EXISTS "users_roles_parent_idx" ON "users_roles" USING btree ("parent_id");
  INSERT INTO "users_roles" ("order", "parent_id", "value")
    SELECT 1, "id", "role"::text::"enum_users_roles" FROM "users"
    WHERE "role" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM "users_roles" r WHERE r."parent_id" = "users"."id");
  ALTER TABLE "users" DROP COLUMN IF EXISTS "role";
  DROP TYPE IF EXISTS "public"."enum_users_role";
  `)
}

/** Back to one role per user: the strongest one they have (admin, then editor, then recruiter). */
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor', 'recruiter');
  ALTER TABLE "users" ADD COLUMN "role" "enum_users_role" DEFAULT 'editor' NOT NULL;
  UPDATE "users" u SET "role" = (
    SELECT r."value"::text::"enum_users_role" FROM "users_roles" r WHERE r."parent_id" = u."id"
    ORDER BY CASE r."value" WHEN 'admin' THEN 1 WHEN 'editor' THEN 2 ELSE 3 END LIMIT 1
  ) WHERE EXISTS (SELECT 1 FROM "users_roles" r WHERE r."parent_id" = u."id");
  DROP TABLE "users_roles" CASCADE;
  DROP TYPE "public"."enum_users_roles";
  `)
}
