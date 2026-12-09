import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/** Adds the "recruiter" user role (vacancies and applications of their own offices only). */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`ALTER TYPE "public"."enum_users_role" ADD VALUE IF NOT EXISTS 'recruiter';`)
}

/** Postgres cannot drop an enum value: recruiters become editors without offices instead. */
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`UPDATE "users" SET "role" = 'editor' WHERE "role" = 'recruiter';`)
}
