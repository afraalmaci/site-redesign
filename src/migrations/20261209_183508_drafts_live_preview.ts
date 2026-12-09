import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_privacy_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__privacy_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__privacy_page_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_services_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_page_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_cases_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cases_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cases_page_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_news_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__news_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__news_page_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_careers_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__careers_v_version_tracks_track" AS ENUM('development', 'consultancy', 'test-and-certification', 'other');
  CREATE TYPE "public"."enum__careers_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__careers_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_about_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__about_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__about_page_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_location_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__location_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__location_page_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_quality_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__quality_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__quality_page_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_company_film_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__company_film_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__company_film_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_contact_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_page_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_header_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__header_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__header_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_footer_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__footer_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__footer_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  CREATE TYPE "public"."enum_labels_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__labels_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__labels_v_published_locale" AS ENUM('en', 'fr', 'de', 'nl');
  ALTER TYPE "public"."enum_users_role" ADD VALUE IF NOT EXISTS 'recruiter';
  CREATE TABLE "_services_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_facts_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_version_capabilities_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_capabilities_points_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_version_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_capabilities_locales" (
  	"label" varchar,
  	"description" varchar,
  	"details" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_version_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"office_id" integer,
  	"contact_id" integer,
  	"address" varchar,
  	"phone" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_image_id" integer,
  	"version_page_image_id" integer,
  	"version_slug" varchar,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__services_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_services_v_locales" (
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_headline" varchar,
  	"version_intro" varchar,
  	"version_url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar,
  	"locale" "_locales"
  );
  
  CREATE TABLE "_privacy_page_v_version_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_privacy_page_v_version_sections_locales" (
  	"heading" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_privacy_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_updated" timestamp(3) with time zone,
  	"version__status" "enum__privacy_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__privacy_page_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_privacy_page_v_locales" (
  	"version_eyebrow" varchar,
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version_updated_label" varchar,
  	"version_toc_label" varchar,
  	"version_questions_heading" varchar,
  	"version_questions_body" varchar,
  	"version_close" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__services_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__services_page_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_services_page_v_locales" (
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version_discover" varchar,
  	"version_capabilities_heading" varchar,
  	"version_read_more" varchar,
  	"version_show_less" varchar,
  	"version_cases_heading" varchar,
  	"version_all_cases" varchar,
  	"version_contacts_heading" varchar,
  	"version_contacts_intro" varchar,
  	"version_phone" varchar,
  	"version_email" varchar,
  	"version_other_services" varchar,
  	"version_all_services" varchar,
  	"version_vision_link" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cases_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__cases_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__cases_page_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_cases_page_v_locales" (
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version_filter_label" varchar,
  	"version_filter_all" varchar,
  	"version_count" varchar,
  	"version_read_case" varchar,
  	"version_all_cases" varchar,
  	"version_client" varchar,
  	"version_sector" varchar,
  	"version_services" varchar,
  	"version_next_case" varchar,
  	"version_cta_heading" varchar,
  	"version_cta_body" varchar,
  	"version_cta_label" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_news_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__news_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__news_page_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_news_page_v_locales" (
  	"version_eyebrow" varchar,
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version_latest" varchar,
  	"version_filter_all" varchar,
  	"version_filter_older" varchar,
  	"version_count" varchar,
  	"version_read_more" varchar,
  	"version_back" varchar,
  	"version_more_heading" varchar,
  	"version_previous" varchar,
  	"version_next" varchar,
  	"version_share_heading" varchar,
  	"version_share_linked_in" varchar,
  	"version_share_email" varchar,
  	"version_copy_link" varchar,
  	"version_link_copied" varchar,
  	"version_only_in" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_careers_v_version_tracks_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_careers_v_version_tracks_points_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_careers_v_version_tracks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"track" "enum__careers_v_version_tracks_track" DEFAULT 'development',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_careers_v_version_tracks_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_careers_v_version_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_careers_v_version_values_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_careers_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__careers_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__careers_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_careers_v_locales" (
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version_cta_label" varchar,
  	"version_positions_count" varchar,
  	"version_tracks_heading" varchar,
  	"version_jobs_heading" varchar,
  	"version_filter_track" varchar,
  	"version_filter_location" varchar,
  	"version_all_tracks" varchar,
  	"version_all_locations" varchar,
  	"version_no_results" varchar,
  	"version_values_heading" varchar,
  	"version_open_heading" varchar,
  	"version_open_body" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_back_to_jobs" varchar,
  	"version_posted_on" varchar,
  	"version_written_in" varchar,
  	"version_apply_heading" varchar,
  	"version_contact_heading" varchar,
  	"version_contact_linked_in" varchar,
  	"version_share_heading" varchar,
  	"version_share_linked_in" varchar,
  	"version_share_email" varchar,
  	"version_copy_link" varchar,
  	"version_link_copied" varchar,
  	"version_form_name" varchar,
  	"version_form_email" varchar,
  	"version_form_message" varchar,
  	"version_form_cv" varchar,
  	"version_form_cv_hint" varchar,
  	"version_form_track" varchar,
  	"version_form_office" varchar,
  	"version_form_any" varchar,
  	"version_form_consent" varchar,
  	"version_form_privacy_link" varchar,
  	"version_form_submit" varchar,
  	"version_form_sending" varchar,
  	"version_form_success_heading" varchar,
  	"version_form_success_body" varchar,
  	"version_error_required" varchar,
  	"version_error_email" varchar,
  	"version_error_cv_type" varchar,
  	"version_error_cv_size" varchar,
  	"version_error_consent" varchar,
  	"version_error_generic" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_page_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_stats_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_page_v_version_offerings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_offerings_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_page_v_version_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_sectors_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_page_v_version_domains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_domains_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_page_v_version_group" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_group_locales" (
  	"name" varchar,
  	"role" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_page_v_version_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_values_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_page_v_version_references" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_certifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_certifications_locales" (
  	"label" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__about_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__about_page_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_about_page_v_locales" (
  	"version_eyebrow" varchar,
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version_offerings_heading" varchar,
  	"version_sectors_heading" varchar,
  	"version_vision_heading" varchar,
  	"version_vision_body" varchar,
  	"version_domains_heading" varchar,
  	"version_group_heading" varchar,
  	"version_group_intro" varchar,
  	"version_values_heading" varchar,
  	"version_values_link" varchar,
  	"version_locations_heading" varchar,
  	"version_locations_intro" varchar,
  	"version_unit_development" varchar,
  	"version_unit_consultancy" varchar,
  	"version_unit_lab" varchar,
  	"version_references_heading" varchar,
  	"version_references_intro" varchar,
  	"version_references_all" varchar,
  	"version_references_page_heading" varchar,
  	"version_references_page_intro" varchar,
  	"version_references_search" varchar,
  	"version_references_count" varchar,
  	"version_references_count_one" varchar,
  	"version_references_none" varchar,
  	"version_certifications_heading" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_location_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__location_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__location_page_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_location_page_v_locales" (
  	"version_eyebrow" varchar,
  	"version_units_one" varchar,
  	"version_units_many" varchar,
  	"version_all_locations" varchar,
  	"version_contact_heading" varchar,
  	"version_your_contact" varchar,
  	"version_only_in" varchar,
  	"version_jobs_heading" varchar,
  	"version_jobs_empty" varchar,
  	"version_jobs_city" varchar,
  	"version_jobs_city_one" varchar,
  	"version_jobs_all" varchar,
  	"version_news_heading" varchar,
  	"version_previous" varchar,
  	"version_next" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_quality_page_v_version_certificates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"standard" varchar DEFAULT 'ISO 9001:2015',
  	"number" varchar,
  	"issuer" varchar,
  	"sites" varchar,
  	"since" timestamp(3) with time zone,
  	"valid_until" timestamp(3) with time zone,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_quality_page_v_version_certificates_locales" (
  	"title" varchar,
  	"scope" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_quality_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__quality_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__quality_page_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_quality_page_v_locales" (
  	"version_eyebrow" varchar,
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version_certificates_heading" varchar,
  	"version_issued_by" varchar,
  	"version_number" varchar,
  	"version_scope" varchar,
  	"version_sites" varchar,
  	"version_since" varchar,
  	"version_valid_until" varchar,
  	"version_page" varchar,
  	"version_view" varchar,
  	"version_close" varchar,
  	"version_previous" varchar,
  	"version_next" varchar,
  	"version_open_full" varchar,
  	"version_belac_eyebrow" varchar,
  	"version_belac_heading" varchar,
  	"version_belac_body" varchar,
  	"version_belac_link" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_quality_page_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_company_film_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_video_id" integer,
  	"version_poster_id" integer,
  	"version__status" "enum__company_film_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__company_film_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_company_film_v_locales" (
  	"version_eyebrow" varchar,
  	"version_heading" varchar,
  	"version_body" varchar,
  	"version_play" varchar,
  	"version_header_label" varchar,
  	"version_close" varchar,
  	"version_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_contact_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_general_email" varchar,
  	"version__status" "enum__contact_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__contact_page_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_contact_page_v_locales" (
  	"version_eyebrow" varchar,
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version_general_label" varchar,
  	"version_copy" varchar,
  	"version_copied" varchar,
  	"version_router_heading" varchar,
  	"version_router_intro" varchar,
  	"version_service_link" varchar,
  	"version_show_all" varchar,
  	"version_show_less" varchar,
  	"version_jobs_tab" varchar,
  	"version_jobs_heading" varchar,
  	"version_jobs_body" varchar,
  	"version_jobs_cta" varchar,
  	"version_locations_heading" varchar,
  	"version_locations_intro" varchar,
  	"version_locations_hint" varchar,
  	"version_filter_all" varchar,
  	"version_unit_development" varchar,
  	"version_unit_consultancy" varchar,
  	"version_unit_lab" varchar,
  	"version_unit_partner" varchar,
  	"version_directions" varchar,
  	"version_city_page" varchar,
  	"version_address_soon" varchar,
  	"version_phone" varchar,
  	"version_email" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_header_v_version_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_header_v_version_nav_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_header_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_cta_href" varchar,
  	"version__status" "enum__header_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__header_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_header_v_locales" (
  	"version_cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v_version_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_certifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_certifications_locales" (
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v_version_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_legal_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_cta_href" varchar,
  	"version_email" varchar,
  	"version__status" "enum__footer_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__footer_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_footer_v_locales" (
  	"version_tagline" varchar,
  	"version_cta_label" varchar,
  	"version_offices_label" varchar DEFAULT 'Offices',
  	"version_copyright" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_labels_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__labels_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__labels_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_labels_v_locales" (
  	"version_skip_to_content" varchar DEFAULT 'Skip to content',
  	"version_home" varchar DEFAULT 'Dekimo home',
  	"version_main_menu" varchar DEFAULT 'Main',
  	"version_footer_menu" varchar DEFAULT 'Footer',
  	"version_open_menu" varchar DEFAULT 'Open menu',
  	"version_close_menu" varchar DEFAULT 'Close menu',
  	"version_language" varchar DEFAULT 'Language',
  	"version_more_about" varchar DEFAULT 'More about {title_lower}',
  	"version_step_counter" varchar DEFAULT '{n} of {total}',
  	"version_view_case" varchar DEFAULT 'View case',
  	"version_not_found_title" varchar DEFAULT 'Page not found',
  	"version_not_found_eyebrow" varchar DEFAULT 'Error 404',
  	"version_not_found_heading" varchar DEFAULT 'We can''t find this page.',
  	"version_not_found_body" varchar DEFAULT 'The page may have moved, or the address may be mistyped.',
  	"version_or_go_to" varchar DEFAULT 'Or go straight to',
  	"version_error_title" varchar DEFAULT 'Something went wrong',
  	"version_error_eyebrow" varchar DEFAULT 'Error',
  	"version_error_heading" varchar DEFAULT 'Something went wrong on our side.',
  	"version_error_body" varchar DEFAULT 'Please try again in a moment. If it keeps happening, email us at {email}.',
  	"version_try_again" varchar DEFAULT 'Try again',
  	"version_back_home" varchar DEFAULT 'Back to the homepage',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "services_links" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "services_contacts" ALTER COLUMN "office_id" DROP NOT NULL;
  ALTER TABLE "services_contacts" ALTER COLUMN "contact_id" DROP NOT NULL;
  ALTER TABLE "services" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "privacy_page_sections_locales" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "privacy_page_sections_locales" ALTER COLUMN "body" DROP NOT NULL;
  ALTER TABLE "careers_tracks" ALTER COLUMN "track" DROP NOT NULL;
  ALTER TABLE "about_page_references" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "quality_page_certificates" ALTER COLUMN "standard" DROP NOT NULL;
  ALTER TABLE "quality_page_certificates_locales" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "header_nav" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "cta_href" DROP NOT NULL;
  ALTER TABLE "footer_links" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "footer_social" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "footer_social" ALTER COLUMN "url" DROP NOT NULL;
  ALTER TABLE "footer_certifications" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "footer_legal" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "footer" ALTER COLUMN "cta_href" DROP NOT NULL;
  ALTER TABLE "footer" ALTER COLUMN "email" DROP NOT NULL;
  ALTER TABLE "_pages_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "services" ADD COLUMN "_status" "enum_services_status" DEFAULT 'draft';
  ALTER TABLE "_cases_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_news_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_jobs_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "privacy_page" ADD COLUMN "_status" "enum_privacy_page_status" DEFAULT 'draft';
  ALTER TABLE "services_page" ADD COLUMN "_status" "enum_services_page_status" DEFAULT 'draft';
  ALTER TABLE "cases_page" ADD COLUMN "_status" "enum_cases_page_status" DEFAULT 'draft';
  ALTER TABLE "news_page" ADD COLUMN "_status" "enum_news_page_status" DEFAULT 'draft';
  ALTER TABLE "careers" ADD COLUMN "_status" "enum_careers_status" DEFAULT 'draft';
  ALTER TABLE "about_page" ADD COLUMN "_status" "enum_about_page_status" DEFAULT 'draft';
  ALTER TABLE "location_page" ADD COLUMN "_status" "enum_location_page_status" DEFAULT 'draft';
  ALTER TABLE "quality_page" ADD COLUMN "_status" "enum_quality_page_status" DEFAULT 'draft';
  ALTER TABLE "company_film" ADD COLUMN "_status" "enum_company_film_status" DEFAULT 'draft';
  ALTER TABLE "contact_page" ADD COLUMN "_status" "enum_contact_page_status" DEFAULT 'draft';
  ALTER TABLE "header" ADD COLUMN "_status" "enum_header_status" DEFAULT 'draft';
  ALTER TABLE "footer" ADD COLUMN "_status" "enum_footer_status" DEFAULT 'draft';
  ALTER TABLE "labels" ADD COLUMN "_status" "enum_labels_status" DEFAULT 'draft';
  ALTER TABLE "_services_v_version_facts" ADD CONSTRAINT "_services_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_facts_locales" ADD CONSTRAINT "_services_v_version_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_capabilities_points" ADD CONSTRAINT "_services_v_version_capabilities_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_capabilities_points_locales" ADD CONSTRAINT "_services_v_version_capabilities_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_capabilities_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_capabilities" ADD CONSTRAINT "_services_v_version_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_capabilities_locales" ADD CONSTRAINT "_services_v_version_capabilities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_links" ADD CONSTRAINT "_services_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_links_locales" ADD CONSTRAINT "_services_v_version_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_contacts" ADD CONSTRAINT "_services_v_version_contacts_office_id_offices_id_fk" FOREIGN KEY ("office_id") REFERENCES "public"."offices"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_version_contacts" ADD CONSTRAINT "_services_v_version_contacts_contact_id_contacts_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contacts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_version_contacts" ADD CONSTRAINT "_services_v_version_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_page_image_id_media_id_fk" FOREIGN KEY ("version_page_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_locales" ADD CONSTRAINT "_services_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_texts" ADD CONSTRAINT "_services_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_privacy_page_v_version_sections" ADD CONSTRAINT "_privacy_page_v_version_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_privacy_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_privacy_page_v_version_sections_locales" ADD CONSTRAINT "_privacy_page_v_version_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_privacy_page_v_version_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_privacy_page_v_locales" ADD CONSTRAINT "_privacy_page_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_privacy_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_page_v_locales" ADD CONSTRAINT "_services_page_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_page_v_locales" ADD CONSTRAINT "_cases_page_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_page_v_locales" ADD CONSTRAINT "_news_page_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_version_tracks_points" ADD CONSTRAINT "_careers_v_version_tracks_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v_version_tracks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_version_tracks_points_locales" ADD CONSTRAINT "_careers_v_version_tracks_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v_version_tracks_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_version_tracks" ADD CONSTRAINT "_careers_v_version_tracks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_version_tracks_locales" ADD CONSTRAINT "_careers_v_version_tracks_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v_version_tracks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_version_values" ADD CONSTRAINT "_careers_v_version_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_version_values_locales" ADD CONSTRAINT "_careers_v_version_values_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v_version_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_locales" ADD CONSTRAINT "_careers_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_stats" ADD CONSTRAINT "_about_page_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_stats_locales" ADD CONSTRAINT "_about_page_v_version_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v_version_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_offerings" ADD CONSTRAINT "_about_page_v_version_offerings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_offerings_locales" ADD CONSTRAINT "_about_page_v_version_offerings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v_version_offerings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_sectors" ADD CONSTRAINT "_about_page_v_version_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_sectors_locales" ADD CONSTRAINT "_about_page_v_version_sectors_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v_version_sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_domains" ADD CONSTRAINT "_about_page_v_version_domains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_domains_locales" ADD CONSTRAINT "_about_page_v_version_domains_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v_version_domains"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_group" ADD CONSTRAINT "_about_page_v_version_group_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_group_locales" ADD CONSTRAINT "_about_page_v_version_group_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v_version_group"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_values" ADD CONSTRAINT "_about_page_v_version_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_values_locales" ADD CONSTRAINT "_about_page_v_version_values_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v_version_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_references" ADD CONSTRAINT "_about_page_v_version_references_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_certifications" ADD CONSTRAINT "_about_page_v_version_certifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_certifications_locales" ADD CONSTRAINT "_about_page_v_version_certifications_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v_version_certifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_locales" ADD CONSTRAINT "_about_page_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_location_page_v_locales" ADD CONSTRAINT "_location_page_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_location_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_quality_page_v_version_certificates" ADD CONSTRAINT "_quality_page_v_version_certificates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_quality_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_quality_page_v_version_certificates_locales" ADD CONSTRAINT "_quality_page_v_version_certificates_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_quality_page_v_version_certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_quality_page_v_locales" ADD CONSTRAINT "_quality_page_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_quality_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_quality_page_v_rels" ADD CONSTRAINT "_quality_page_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_quality_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_quality_page_v_rels" ADD CONSTRAINT "_quality_page_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_film_v" ADD CONSTRAINT "_company_film_v_version_video_id_media_id_fk" FOREIGN KEY ("version_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_company_film_v" ADD CONSTRAINT "_company_film_v_version_poster_id_media_id_fk" FOREIGN KEY ("version_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_company_film_v_locales" ADD CONSTRAINT "_company_film_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_film_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_page_v_locales" ADD CONSTRAINT "_contact_page_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_nav" ADD CONSTRAINT "_header_v_version_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_nav_locales" ADD CONSTRAINT "_header_v_version_nav_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v_version_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_locales" ADD CONSTRAINT "_header_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_links" ADD CONSTRAINT "_footer_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_links_locales" ADD CONSTRAINT "_footer_v_version_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_social" ADD CONSTRAINT "_footer_v_version_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_certifications" ADD CONSTRAINT "_footer_v_version_certifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_certifications_locales" ADD CONSTRAINT "_footer_v_version_certifications_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_certifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_legal" ADD CONSTRAINT "_footer_v_version_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_legal_locales" ADD CONSTRAINT "_footer_v_version_legal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_legal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_locales" ADD CONSTRAINT "_footer_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_labels_v_locales" ADD CONSTRAINT "_labels_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_labels_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_services_v_version_facts_order_idx" ON "_services_v_version_facts" USING btree ("_order");
  CREATE INDEX "_services_v_version_facts_parent_id_idx" ON "_services_v_version_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_facts_locales_locale_parent_id_unique" ON "_services_v_version_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_version_facts_locales_parent_id_idx" ON "_services_v_version_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_capabilities_points_order_idx" ON "_services_v_version_capabilities_points" USING btree ("_order");
  CREATE INDEX "_services_v_version_capabilities_points_parent_id_idx" ON "_services_v_version_capabilities_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_capabilities_points_locales_locale_paren" ON "_services_v_version_capabilities_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_version_capabilities_points_locales_parent_i_idx" ON "_services_v_version_capabilities_points_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_capabilities_order_idx" ON "_services_v_version_capabilities" USING btree ("_order");
  CREATE INDEX "_services_v_version_capabilities_parent_id_idx" ON "_services_v_version_capabilities" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_capabilities_locales_locale_parent_id_un" ON "_services_v_version_capabilities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_version_capabilities_locales_parent_id_idx" ON "_services_v_version_capabilities_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_links_order_idx" ON "_services_v_version_links" USING btree ("_order");
  CREATE INDEX "_services_v_version_links_parent_id_idx" ON "_services_v_version_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_links_locales_locale_parent_id_unique" ON "_services_v_version_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_version_links_locales_parent_id_idx" ON "_services_v_version_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_contacts_order_idx" ON "_services_v_version_contacts" USING btree ("_order");
  CREATE INDEX "_services_v_version_contacts_parent_id_idx" ON "_services_v_version_contacts" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_contacts_office_idx" ON "_services_v_version_contacts" USING btree ("office_id");
  CREATE INDEX "_services_v_version_contacts_contact_idx" ON "_services_v_version_contacts" USING btree ("contact_id");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_image_idx" ON "_services_v" USING btree ("version_image_id");
  CREATE INDEX "_services_v_version_version_page_image_idx" ON "_services_v" USING btree ("version_page_image_id");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "_services_v" USING btree ("version_slug");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_snapshot_idx" ON "_services_v" USING btree ("snapshot");
  CREATE INDEX "_services_v_published_locale_idx" ON "_services_v" USING btree ("published_locale");
  CREATE INDEX "_services_v_latest_idx" ON "_services_v" USING btree ("latest");
  CREATE INDEX "_services_v_autosave_idx" ON "_services_v" USING btree ("autosave");
  CREATE INDEX "_services_v_version_version_url_idx" ON "_services_v_locales" USING btree ("version_url","_locale");
  CREATE UNIQUE INDEX "_services_v_locales_locale_parent_id_unique" ON "_services_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_locales_parent_id_idx" ON "_services_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_texts_order_parent" ON "_services_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "_services_v_texts_locale_parent" ON "_services_v_texts" USING btree ("locale","parent_id");
  CREATE INDEX "_privacy_page_v_version_sections_order_idx" ON "_privacy_page_v_version_sections" USING btree ("_order");
  CREATE INDEX "_privacy_page_v_version_sections_parent_id_idx" ON "_privacy_page_v_version_sections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_privacy_page_v_version_sections_locales_locale_parent_id_un" ON "_privacy_page_v_version_sections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_privacy_page_v_version_sections_locales_parent_id_idx" ON "_privacy_page_v_version_sections_locales" USING btree ("_parent_id");
  CREATE INDEX "_privacy_page_v_version_version__status_idx" ON "_privacy_page_v" USING btree ("version__status");
  CREATE INDEX "_privacy_page_v_created_at_idx" ON "_privacy_page_v" USING btree ("created_at");
  CREATE INDEX "_privacy_page_v_updated_at_idx" ON "_privacy_page_v" USING btree ("updated_at");
  CREATE INDEX "_privacy_page_v_snapshot_idx" ON "_privacy_page_v" USING btree ("snapshot");
  CREATE INDEX "_privacy_page_v_published_locale_idx" ON "_privacy_page_v" USING btree ("published_locale");
  CREATE INDEX "_privacy_page_v_latest_idx" ON "_privacy_page_v" USING btree ("latest");
  CREATE INDEX "_privacy_page_v_autosave_idx" ON "_privacy_page_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_privacy_page_v_locales_locale_parent_id_unique" ON "_privacy_page_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_privacy_page_v_locales_parent_id_idx" ON "_privacy_page_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_page_v_version_version__status_idx" ON "_services_page_v" USING btree ("version__status");
  CREATE INDEX "_services_page_v_created_at_idx" ON "_services_page_v" USING btree ("created_at");
  CREATE INDEX "_services_page_v_updated_at_idx" ON "_services_page_v" USING btree ("updated_at");
  CREATE INDEX "_services_page_v_snapshot_idx" ON "_services_page_v" USING btree ("snapshot");
  CREATE INDEX "_services_page_v_published_locale_idx" ON "_services_page_v" USING btree ("published_locale");
  CREATE INDEX "_services_page_v_latest_idx" ON "_services_page_v" USING btree ("latest");
  CREATE INDEX "_services_page_v_autosave_idx" ON "_services_page_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_services_page_v_locales_locale_parent_id_unique" ON "_services_page_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_page_v_locales_parent_id_idx" ON "_services_page_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_cases_page_v_version_version__status_idx" ON "_cases_page_v" USING btree ("version__status");
  CREATE INDEX "_cases_page_v_created_at_idx" ON "_cases_page_v" USING btree ("created_at");
  CREATE INDEX "_cases_page_v_updated_at_idx" ON "_cases_page_v" USING btree ("updated_at");
  CREATE INDEX "_cases_page_v_snapshot_idx" ON "_cases_page_v" USING btree ("snapshot");
  CREATE INDEX "_cases_page_v_published_locale_idx" ON "_cases_page_v" USING btree ("published_locale");
  CREATE INDEX "_cases_page_v_latest_idx" ON "_cases_page_v" USING btree ("latest");
  CREATE INDEX "_cases_page_v_autosave_idx" ON "_cases_page_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_cases_page_v_locales_locale_parent_id_unique" ON "_cases_page_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cases_page_v_locales_parent_id_idx" ON "_cases_page_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_news_page_v_version_version__status_idx" ON "_news_page_v" USING btree ("version__status");
  CREATE INDEX "_news_page_v_created_at_idx" ON "_news_page_v" USING btree ("created_at");
  CREATE INDEX "_news_page_v_updated_at_idx" ON "_news_page_v" USING btree ("updated_at");
  CREATE INDEX "_news_page_v_snapshot_idx" ON "_news_page_v" USING btree ("snapshot");
  CREATE INDEX "_news_page_v_published_locale_idx" ON "_news_page_v" USING btree ("published_locale");
  CREATE INDEX "_news_page_v_latest_idx" ON "_news_page_v" USING btree ("latest");
  CREATE INDEX "_news_page_v_autosave_idx" ON "_news_page_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_news_page_v_locales_locale_parent_id_unique" ON "_news_page_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_news_page_v_locales_parent_id_idx" ON "_news_page_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_careers_v_version_tracks_points_order_idx" ON "_careers_v_version_tracks_points" USING btree ("_order");
  CREATE INDEX "_careers_v_version_tracks_points_parent_id_idx" ON "_careers_v_version_tracks_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_careers_v_version_tracks_points_locales_locale_parent_id_un" ON "_careers_v_version_tracks_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_careers_v_version_tracks_points_locales_parent_id_idx" ON "_careers_v_version_tracks_points_locales" USING btree ("_parent_id");
  CREATE INDEX "_careers_v_version_tracks_order_idx" ON "_careers_v_version_tracks" USING btree ("_order");
  CREATE INDEX "_careers_v_version_tracks_parent_id_idx" ON "_careers_v_version_tracks" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_careers_v_version_tracks_locales_locale_parent_id_unique" ON "_careers_v_version_tracks_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_careers_v_version_tracks_locales_parent_id_idx" ON "_careers_v_version_tracks_locales" USING btree ("_parent_id");
  CREATE INDEX "_careers_v_version_values_order_idx" ON "_careers_v_version_values" USING btree ("_order");
  CREATE INDEX "_careers_v_version_values_parent_id_idx" ON "_careers_v_version_values" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_careers_v_version_values_locales_locale_parent_id_unique" ON "_careers_v_version_values_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_careers_v_version_values_locales_parent_id_idx" ON "_careers_v_version_values_locales" USING btree ("_parent_id");
  CREATE INDEX "_careers_v_version_version__status_idx" ON "_careers_v" USING btree ("version__status");
  CREATE INDEX "_careers_v_created_at_idx" ON "_careers_v" USING btree ("created_at");
  CREATE INDEX "_careers_v_updated_at_idx" ON "_careers_v" USING btree ("updated_at");
  CREATE INDEX "_careers_v_snapshot_idx" ON "_careers_v" USING btree ("snapshot");
  CREATE INDEX "_careers_v_published_locale_idx" ON "_careers_v" USING btree ("published_locale");
  CREATE INDEX "_careers_v_latest_idx" ON "_careers_v" USING btree ("latest");
  CREATE INDEX "_careers_v_autosave_idx" ON "_careers_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_careers_v_locales_locale_parent_id_unique" ON "_careers_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_careers_v_locales_parent_id_idx" ON "_careers_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_stats_order_idx" ON "_about_page_v_version_stats" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_stats_parent_id_idx" ON "_about_page_v_version_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_about_page_v_version_stats_locales_locale_parent_id_unique" ON "_about_page_v_version_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_page_v_version_stats_locales_parent_id_idx" ON "_about_page_v_version_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_offerings_order_idx" ON "_about_page_v_version_offerings" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_offerings_parent_id_idx" ON "_about_page_v_version_offerings" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_about_page_v_version_offerings_locales_locale_parent_id_uni" ON "_about_page_v_version_offerings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_page_v_version_offerings_locales_parent_id_idx" ON "_about_page_v_version_offerings_locales" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_sectors_order_idx" ON "_about_page_v_version_sectors" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_sectors_parent_id_idx" ON "_about_page_v_version_sectors" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_about_page_v_version_sectors_locales_locale_parent_id_uniqu" ON "_about_page_v_version_sectors_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_page_v_version_sectors_locales_parent_id_idx" ON "_about_page_v_version_sectors_locales" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_domains_order_idx" ON "_about_page_v_version_domains" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_domains_parent_id_idx" ON "_about_page_v_version_domains" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_about_page_v_version_domains_locales_locale_parent_id_uniqu" ON "_about_page_v_version_domains_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_page_v_version_domains_locales_parent_id_idx" ON "_about_page_v_version_domains_locales" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_group_order_idx" ON "_about_page_v_version_group" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_group_parent_id_idx" ON "_about_page_v_version_group" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_about_page_v_version_group_locales_locale_parent_id_unique" ON "_about_page_v_version_group_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_page_v_version_group_locales_parent_id_idx" ON "_about_page_v_version_group_locales" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_values_order_idx" ON "_about_page_v_version_values" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_values_parent_id_idx" ON "_about_page_v_version_values" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_about_page_v_version_values_locales_locale_parent_id_unique" ON "_about_page_v_version_values_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_page_v_version_values_locales_parent_id_idx" ON "_about_page_v_version_values_locales" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_references_order_idx" ON "_about_page_v_version_references" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_references_parent_id_idx" ON "_about_page_v_version_references" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_certifications_order_idx" ON "_about_page_v_version_certifications" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_certifications_parent_id_idx" ON "_about_page_v_version_certifications" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_about_page_v_version_certifications_locales_locale_parent_i" ON "_about_page_v_version_certifications_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_page_v_version_certifications_locales_parent_id_idx" ON "_about_page_v_version_certifications_locales" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_version__status_idx" ON "_about_page_v" USING btree ("version__status");
  CREATE INDEX "_about_page_v_created_at_idx" ON "_about_page_v" USING btree ("created_at");
  CREATE INDEX "_about_page_v_updated_at_idx" ON "_about_page_v" USING btree ("updated_at");
  CREATE INDEX "_about_page_v_snapshot_idx" ON "_about_page_v" USING btree ("snapshot");
  CREATE INDEX "_about_page_v_published_locale_idx" ON "_about_page_v" USING btree ("published_locale");
  CREATE INDEX "_about_page_v_latest_idx" ON "_about_page_v" USING btree ("latest");
  CREATE INDEX "_about_page_v_autosave_idx" ON "_about_page_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_about_page_v_locales_locale_parent_id_unique" ON "_about_page_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_page_v_locales_parent_id_idx" ON "_about_page_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_location_page_v_version_version__status_idx" ON "_location_page_v" USING btree ("version__status");
  CREATE INDEX "_location_page_v_created_at_idx" ON "_location_page_v" USING btree ("created_at");
  CREATE INDEX "_location_page_v_updated_at_idx" ON "_location_page_v" USING btree ("updated_at");
  CREATE INDEX "_location_page_v_snapshot_idx" ON "_location_page_v" USING btree ("snapshot");
  CREATE INDEX "_location_page_v_published_locale_idx" ON "_location_page_v" USING btree ("published_locale");
  CREATE INDEX "_location_page_v_latest_idx" ON "_location_page_v" USING btree ("latest");
  CREATE INDEX "_location_page_v_autosave_idx" ON "_location_page_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_location_page_v_locales_locale_parent_id_unique" ON "_location_page_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_location_page_v_locales_parent_id_idx" ON "_location_page_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_quality_page_v_version_certificates_order_idx" ON "_quality_page_v_version_certificates" USING btree ("_order");
  CREATE INDEX "_quality_page_v_version_certificates_parent_id_idx" ON "_quality_page_v_version_certificates" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_quality_page_v_version_certificates_locales_locale_parent_i" ON "_quality_page_v_version_certificates_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_quality_page_v_version_certificates_locales_parent_id_idx" ON "_quality_page_v_version_certificates_locales" USING btree ("_parent_id");
  CREATE INDEX "_quality_page_v_version_version__status_idx" ON "_quality_page_v" USING btree ("version__status");
  CREATE INDEX "_quality_page_v_created_at_idx" ON "_quality_page_v" USING btree ("created_at");
  CREATE INDEX "_quality_page_v_updated_at_idx" ON "_quality_page_v" USING btree ("updated_at");
  CREATE INDEX "_quality_page_v_snapshot_idx" ON "_quality_page_v" USING btree ("snapshot");
  CREATE INDEX "_quality_page_v_published_locale_idx" ON "_quality_page_v" USING btree ("published_locale");
  CREATE INDEX "_quality_page_v_latest_idx" ON "_quality_page_v" USING btree ("latest");
  CREATE INDEX "_quality_page_v_autosave_idx" ON "_quality_page_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_quality_page_v_locales_locale_parent_id_unique" ON "_quality_page_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_quality_page_v_locales_parent_id_idx" ON "_quality_page_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_quality_page_v_rels_order_idx" ON "_quality_page_v_rels" USING btree ("order");
  CREATE INDEX "_quality_page_v_rels_parent_idx" ON "_quality_page_v_rels" USING btree ("parent_id");
  CREATE INDEX "_quality_page_v_rels_path_idx" ON "_quality_page_v_rels" USING btree ("path");
  CREATE INDEX "_quality_page_v_rels_media_id_idx" ON "_quality_page_v_rels" USING btree ("media_id");
  CREATE INDEX "_company_film_v_version_version_video_idx" ON "_company_film_v" USING btree ("version_video_id");
  CREATE INDEX "_company_film_v_version_version_poster_idx" ON "_company_film_v" USING btree ("version_poster_id");
  CREATE INDEX "_company_film_v_version_version__status_idx" ON "_company_film_v" USING btree ("version__status");
  CREATE INDEX "_company_film_v_created_at_idx" ON "_company_film_v" USING btree ("created_at");
  CREATE INDEX "_company_film_v_updated_at_idx" ON "_company_film_v" USING btree ("updated_at");
  CREATE INDEX "_company_film_v_snapshot_idx" ON "_company_film_v" USING btree ("snapshot");
  CREATE INDEX "_company_film_v_published_locale_idx" ON "_company_film_v" USING btree ("published_locale");
  CREATE INDEX "_company_film_v_latest_idx" ON "_company_film_v" USING btree ("latest");
  CREATE INDEX "_company_film_v_autosave_idx" ON "_company_film_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_company_film_v_locales_locale_parent_id_unique" ON "_company_film_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_company_film_v_locales_parent_id_idx" ON "_company_film_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_contact_page_v_version_version__status_idx" ON "_contact_page_v" USING btree ("version__status");
  CREATE INDEX "_contact_page_v_created_at_idx" ON "_contact_page_v" USING btree ("created_at");
  CREATE INDEX "_contact_page_v_updated_at_idx" ON "_contact_page_v" USING btree ("updated_at");
  CREATE INDEX "_contact_page_v_snapshot_idx" ON "_contact_page_v" USING btree ("snapshot");
  CREATE INDEX "_contact_page_v_published_locale_idx" ON "_contact_page_v" USING btree ("published_locale");
  CREATE INDEX "_contact_page_v_latest_idx" ON "_contact_page_v" USING btree ("latest");
  CREATE INDEX "_contact_page_v_autosave_idx" ON "_contact_page_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_contact_page_v_locales_locale_parent_id_unique" ON "_contact_page_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contact_page_v_locales_parent_id_idx" ON "_contact_page_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_header_v_version_nav_order_idx" ON "_header_v_version_nav" USING btree ("_order");
  CREATE INDEX "_header_v_version_nav_parent_id_idx" ON "_header_v_version_nav" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_header_v_version_nav_locales_locale_parent_id_unique" ON "_header_v_version_nav_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_header_v_version_nav_locales_parent_id_idx" ON "_header_v_version_nav_locales" USING btree ("_parent_id");
  CREATE INDEX "_header_v_version_version__status_idx" ON "_header_v" USING btree ("version__status");
  CREATE INDEX "_header_v_created_at_idx" ON "_header_v" USING btree ("created_at");
  CREATE INDEX "_header_v_updated_at_idx" ON "_header_v" USING btree ("updated_at");
  CREATE INDEX "_header_v_snapshot_idx" ON "_header_v" USING btree ("snapshot");
  CREATE INDEX "_header_v_published_locale_idx" ON "_header_v" USING btree ("published_locale");
  CREATE INDEX "_header_v_latest_idx" ON "_header_v" USING btree ("latest");
  CREATE INDEX "_header_v_autosave_idx" ON "_header_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_header_v_locales_locale_parent_id_unique" ON "_header_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_header_v_locales_parent_id_idx" ON "_header_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_links_order_idx" ON "_footer_v_version_links" USING btree ("_order");
  CREATE INDEX "_footer_v_version_links_parent_id_idx" ON "_footer_v_version_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_links_locales_locale_parent_id_unique" ON "_footer_v_version_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_links_locales_parent_id_idx" ON "_footer_v_version_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_social_order_idx" ON "_footer_v_version_social" USING btree ("_order");
  CREATE INDEX "_footer_v_version_social_parent_id_idx" ON "_footer_v_version_social" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_certifications_order_idx" ON "_footer_v_version_certifications" USING btree ("_order");
  CREATE INDEX "_footer_v_version_certifications_parent_id_idx" ON "_footer_v_version_certifications" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_certifications_locales_locale_parent_id_un" ON "_footer_v_version_certifications_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_certifications_locales_parent_id_idx" ON "_footer_v_version_certifications_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_legal_order_idx" ON "_footer_v_version_legal" USING btree ("_order");
  CREATE INDEX "_footer_v_version_legal_parent_id_idx" ON "_footer_v_version_legal" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_legal_locales_locale_parent_id_unique" ON "_footer_v_version_legal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_legal_locales_parent_id_idx" ON "_footer_v_version_legal_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_version__status_idx" ON "_footer_v" USING btree ("version__status");
  CREATE INDEX "_footer_v_created_at_idx" ON "_footer_v" USING btree ("created_at");
  CREATE INDEX "_footer_v_updated_at_idx" ON "_footer_v" USING btree ("updated_at");
  CREATE INDEX "_footer_v_snapshot_idx" ON "_footer_v" USING btree ("snapshot");
  CREATE INDEX "_footer_v_published_locale_idx" ON "_footer_v" USING btree ("published_locale");
  CREATE INDEX "_footer_v_latest_idx" ON "_footer_v" USING btree ("latest");
  CREATE INDEX "_footer_v_autosave_idx" ON "_footer_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_footer_v_locales_locale_parent_id_unique" ON "_footer_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_locales_parent_id_idx" ON "_footer_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_labels_v_version_version__status_idx" ON "_labels_v" USING btree ("version__status");
  CREATE INDEX "_labels_v_created_at_idx" ON "_labels_v" USING btree ("created_at");
  CREATE INDEX "_labels_v_updated_at_idx" ON "_labels_v" USING btree ("updated_at");
  CREATE INDEX "_labels_v_snapshot_idx" ON "_labels_v" USING btree ("snapshot");
  CREATE INDEX "_labels_v_published_locale_idx" ON "_labels_v" USING btree ("published_locale");
  CREATE INDEX "_labels_v_latest_idx" ON "_labels_v" USING btree ("latest");
  CREATE INDEX "_labels_v_autosave_idx" ON "_labels_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_labels_v_locales_locale_parent_id_unique" ON "_labels_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_labels_v_locales_parent_id_idx" ON "_labels_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "services__status_idx" ON "services" USING btree ("_status");
  CREATE INDEX "_cases_v_autosave_idx" ON "_cases_v" USING btree ("autosave");
  CREATE INDEX "_news_v_autosave_idx" ON "_news_v" USING btree ("autosave");
  CREATE INDEX "_jobs_v_autosave_idx" ON "_jobs_v" USING btree ("autosave");
  CREATE INDEX "privacy_page__status_idx" ON "privacy_page" USING btree ("_status");
  CREATE INDEX "services_page__status_idx" ON "services_page" USING btree ("_status");
  CREATE INDEX "cases_page__status_idx" ON "cases_page" USING btree ("_status");
  CREATE INDEX "news_page__status_idx" ON "news_page" USING btree ("_status");
  CREATE INDEX "careers__status_idx" ON "careers" USING btree ("_status");
  CREATE INDEX "about_page__status_idx" ON "about_page" USING btree ("_status");
  CREATE INDEX "location_page__status_idx" ON "location_page" USING btree ("_status");
  CREATE INDEX "quality_page__status_idx" ON "quality_page" USING btree ("_status");
  CREATE INDEX "company_film__status_idx" ON "company_film" USING btree ("_status");
  CREATE INDEX "contact_page__status_idx" ON "contact_page" USING btree ("_status");
  CREATE INDEX "header__status_idx" ON "header" USING btree ("_status");
  CREATE INDEX "footer__status_idx" ON "footer" USING btree ("_status");
  CREATE INDEX "labels__status_idx" ON "labels" USING btree ("_status");
  -- Everything already on the site stays published; only new edits start as drafts.
  UPDATE "services" SET "_status" = 'published';
  UPDATE "privacy_page" SET "_status" = 'published';
  UPDATE "services_page" SET "_status" = 'published';
  UPDATE "cases_page" SET "_status" = 'published';
  UPDATE "news_page" SET "_status" = 'published';
  UPDATE "careers" SET "_status" = 'published';
  UPDATE "about_page" SET "_status" = 'published';
  UPDATE "location_page" SET "_status" = 'published';
  UPDATE "quality_page" SET "_status" = 'published';
  UPDATE "company_film" SET "_status" = 'published';
  UPDATE "contact_page" SET "_status" = 'published';
  UPDATE "header" SET "_status" = 'published';
  UPDATE "footer" SET "_status" = 'published';
  UPDATE "labels" SET "_status" = 'published';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_services_v_version_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_facts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_capabilities_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_capabilities_points_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_capabilities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_capabilities_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_contacts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_privacy_page_v_version_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_privacy_page_v_version_sections_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_privacy_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_privacy_page_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_page_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_page_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_page_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_careers_v_version_tracks_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_careers_v_version_tracks_points_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_careers_v_version_tracks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_careers_v_version_tracks_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_careers_v_version_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_careers_v_version_values_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_careers_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_careers_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_offerings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_offerings_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_sectors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_sectors_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_domains" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_domains_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_group" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_group_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_values_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_references" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_certifications" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_version_certifications_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_page_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_location_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_location_page_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_quality_page_v_version_certificates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_quality_page_v_version_certificates_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_quality_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_quality_page_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_quality_page_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_company_film_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_company_film_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_contact_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_contact_page_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_nav" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_nav_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_social" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_certifications" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_certifications_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_legal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_legal_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_labels_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_labels_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_services_v_version_facts" CASCADE;
  DROP TABLE "_services_v_version_facts_locales" CASCADE;
  DROP TABLE "_services_v_version_capabilities_points" CASCADE;
  DROP TABLE "_services_v_version_capabilities_points_locales" CASCADE;
  DROP TABLE "_services_v_version_capabilities" CASCADE;
  DROP TABLE "_services_v_version_capabilities_locales" CASCADE;
  DROP TABLE "_services_v_version_links" CASCADE;
  DROP TABLE "_services_v_version_links_locales" CASCADE;
  DROP TABLE "_services_v_version_contacts" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "_services_v_locales" CASCADE;
  DROP TABLE "_services_v_texts" CASCADE;
  DROP TABLE "_privacy_page_v_version_sections" CASCADE;
  DROP TABLE "_privacy_page_v_version_sections_locales" CASCADE;
  DROP TABLE "_privacy_page_v" CASCADE;
  DROP TABLE "_privacy_page_v_locales" CASCADE;
  DROP TABLE "_services_page_v" CASCADE;
  DROP TABLE "_services_page_v_locales" CASCADE;
  DROP TABLE "_cases_page_v" CASCADE;
  DROP TABLE "_cases_page_v_locales" CASCADE;
  DROP TABLE "_news_page_v" CASCADE;
  DROP TABLE "_news_page_v_locales" CASCADE;
  DROP TABLE "_careers_v_version_tracks_points" CASCADE;
  DROP TABLE "_careers_v_version_tracks_points_locales" CASCADE;
  DROP TABLE "_careers_v_version_tracks" CASCADE;
  DROP TABLE "_careers_v_version_tracks_locales" CASCADE;
  DROP TABLE "_careers_v_version_values" CASCADE;
  DROP TABLE "_careers_v_version_values_locales" CASCADE;
  DROP TABLE "_careers_v" CASCADE;
  DROP TABLE "_careers_v_locales" CASCADE;
  DROP TABLE "_about_page_v_version_stats" CASCADE;
  DROP TABLE "_about_page_v_version_stats_locales" CASCADE;
  DROP TABLE "_about_page_v_version_offerings" CASCADE;
  DROP TABLE "_about_page_v_version_offerings_locales" CASCADE;
  DROP TABLE "_about_page_v_version_sectors" CASCADE;
  DROP TABLE "_about_page_v_version_sectors_locales" CASCADE;
  DROP TABLE "_about_page_v_version_domains" CASCADE;
  DROP TABLE "_about_page_v_version_domains_locales" CASCADE;
  DROP TABLE "_about_page_v_version_group" CASCADE;
  DROP TABLE "_about_page_v_version_group_locales" CASCADE;
  DROP TABLE "_about_page_v_version_values" CASCADE;
  DROP TABLE "_about_page_v_version_values_locales" CASCADE;
  DROP TABLE "_about_page_v_version_references" CASCADE;
  DROP TABLE "_about_page_v_version_certifications" CASCADE;
  DROP TABLE "_about_page_v_version_certifications_locales" CASCADE;
  DROP TABLE "_about_page_v" CASCADE;
  DROP TABLE "_about_page_v_locales" CASCADE;
  DROP TABLE "_location_page_v" CASCADE;
  DROP TABLE "_location_page_v_locales" CASCADE;
  DROP TABLE "_quality_page_v_version_certificates" CASCADE;
  DROP TABLE "_quality_page_v_version_certificates_locales" CASCADE;
  DROP TABLE "_quality_page_v" CASCADE;
  DROP TABLE "_quality_page_v_locales" CASCADE;
  DROP TABLE "_quality_page_v_rels" CASCADE;
  DROP TABLE "_company_film_v" CASCADE;
  DROP TABLE "_company_film_v_locales" CASCADE;
  DROP TABLE "_contact_page_v" CASCADE;
  DROP TABLE "_contact_page_v_locales" CASCADE;
  DROP TABLE "_header_v_version_nav" CASCADE;
  DROP TABLE "_header_v_version_nav_locales" CASCADE;
  DROP TABLE "_header_v" CASCADE;
  DROP TABLE "_header_v_locales" CASCADE;
  DROP TABLE "_footer_v_version_links" CASCADE;
  DROP TABLE "_footer_v_version_links_locales" CASCADE;
  DROP TABLE "_footer_v_version_social" CASCADE;
  DROP TABLE "_footer_v_version_certifications" CASCADE;
  DROP TABLE "_footer_v_version_certifications_locales" CASCADE;
  DROP TABLE "_footer_v_version_legal" CASCADE;
  DROP TABLE "_footer_v_version_legal_locales" CASCADE;
  DROP TABLE "_footer_v" CASCADE;
  DROP TABLE "_footer_v_locales" CASCADE;
  DROP TABLE "_labels_v" CASCADE;
  DROP TABLE "_labels_v_locales" CASCADE;
  ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE text;
  ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'editor'::text;
  DROP INDEX "_pages_v_autosave_idx";
  DROP INDEX "services__status_idx";
  DROP INDEX "_cases_v_autosave_idx";
  DROP INDEX "_news_v_autosave_idx";
  DROP INDEX "_jobs_v_autosave_idx";
  DROP INDEX "privacy_page__status_idx";
  DROP INDEX "services_page__status_idx";
  DROP INDEX "cases_page__status_idx";
  DROP INDEX "news_page__status_idx";
  DROP INDEX "careers__status_idx";
  DROP INDEX "about_page__status_idx";
  DROP INDEX "location_page__status_idx";
  DROP INDEX "quality_page__status_idx";
  DROP INDEX "company_film__status_idx";
  DROP INDEX "contact_page__status_idx";
  DROP INDEX "header__status_idx";
  DROP INDEX "footer__status_idx";
  DROP INDEX "labels__status_idx";
  ALTER TABLE "services_links" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "services_contacts" ALTER COLUMN "office_id" SET NOT NULL;
  ALTER TABLE "services_contacts" ALTER COLUMN "contact_id" SET NOT NULL;
  ALTER TABLE "services" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "privacy_page_sections_locales" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "privacy_page_sections_locales" ALTER COLUMN "body" SET NOT NULL;
  ALTER TABLE "careers_tracks" ALTER COLUMN "track" SET NOT NULL;
  ALTER TABLE "about_page_references" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "quality_page_certificates" ALTER COLUMN "standard" SET NOT NULL;
  ALTER TABLE "quality_page_certificates_locales" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "header_nav" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "cta_href" SET NOT NULL;
  ALTER TABLE "footer_links" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "footer_social" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "footer_social" ALTER COLUMN "url" SET NOT NULL;
  ALTER TABLE "footer_certifications" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "footer_legal" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "footer" ALTER COLUMN "cta_href" SET NOT NULL;
  ALTER TABLE "footer" ALTER COLUMN "email" SET NOT NULL;
  ALTER TABLE "_pages_v" DROP COLUMN "autosave";
  ALTER TABLE "services" DROP COLUMN "_status";
  ALTER TABLE "_cases_v" DROP COLUMN "autosave";
  ALTER TABLE "_news_v" DROP COLUMN "autosave";
  ALTER TABLE "_jobs_v" DROP COLUMN "autosave";
  ALTER TABLE "privacy_page" DROP COLUMN "_status";
  ALTER TABLE "services_page" DROP COLUMN "_status";
  ALTER TABLE "cases_page" DROP COLUMN "_status";
  ALTER TABLE "news_page" DROP COLUMN "_status";
  ALTER TABLE "careers" DROP COLUMN "_status";
  ALTER TABLE "about_page" DROP COLUMN "_status";
  ALTER TABLE "location_page" DROP COLUMN "_status";
  ALTER TABLE "quality_page" DROP COLUMN "_status";
  ALTER TABLE "company_film" DROP COLUMN "_status";
  ALTER TABLE "contact_page" DROP COLUMN "_status";
  ALTER TABLE "header" DROP COLUMN "_status";
  ALTER TABLE "footer" DROP COLUMN "_status";
  ALTER TABLE "labels" DROP COLUMN "_status";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum__services_v_published_locale";
  DROP TYPE "public"."enum_privacy_page_status";
  DROP TYPE "public"."enum__privacy_page_v_version_status";
  DROP TYPE "public"."enum__privacy_page_v_published_locale";
  DROP TYPE "public"."enum_services_page_status";
  DROP TYPE "public"."enum__services_page_v_version_status";
  DROP TYPE "public"."enum__services_page_v_published_locale";
  DROP TYPE "public"."enum_cases_page_status";
  DROP TYPE "public"."enum__cases_page_v_version_status";
  DROP TYPE "public"."enum__cases_page_v_published_locale";
  DROP TYPE "public"."enum_news_page_status";
  DROP TYPE "public"."enum__news_page_v_version_status";
  DROP TYPE "public"."enum__news_page_v_published_locale";
  DROP TYPE "public"."enum_careers_status";
  DROP TYPE "public"."enum__careers_v_version_tracks_track";
  DROP TYPE "public"."enum__careers_v_version_status";
  DROP TYPE "public"."enum__careers_v_published_locale";
  DROP TYPE "public"."enum_about_page_status";
  DROP TYPE "public"."enum__about_page_v_version_status";
  DROP TYPE "public"."enum__about_page_v_published_locale";
  DROP TYPE "public"."enum_location_page_status";
  DROP TYPE "public"."enum__location_page_v_version_status";
  DROP TYPE "public"."enum__location_page_v_published_locale";
  DROP TYPE "public"."enum_quality_page_status";
  DROP TYPE "public"."enum__quality_page_v_version_status";
  DROP TYPE "public"."enum__quality_page_v_published_locale";
  DROP TYPE "public"."enum_company_film_status";
  DROP TYPE "public"."enum__company_film_v_version_status";
  DROP TYPE "public"."enum__company_film_v_published_locale";
  DROP TYPE "public"."enum_contact_page_status";
  DROP TYPE "public"."enum__contact_page_v_version_status";
  DROP TYPE "public"."enum__contact_page_v_published_locale";
  DROP TYPE "public"."enum_header_status";
  DROP TYPE "public"."enum__header_v_version_status";
  DROP TYPE "public"."enum__header_v_published_locale";
  DROP TYPE "public"."enum_footer_status";
  DROP TYPE "public"."enum__footer_v_version_status";
  DROP TYPE "public"."enum__footer_v_published_locale";
  DROP TYPE "public"."enum_labels_status";
  DROP TYPE "public"."enum__labels_v_version_status";
  DROP TYPE "public"."enum__labels_v_published_locale";`)
}
