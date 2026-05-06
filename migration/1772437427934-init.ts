import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1772437427934 implements MigrationInterface {
    name = 'Init1772437427934'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "loggers" ("created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "created_by" integer, "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), "updated_by" integer, "deleted_at" TIMESTAMP WITH TIME ZONE, "deleted_by" integer, "id" SERIAL NOT NULL, "message" character varying NOT NULL, "metadata" jsonb, "log_type" character varying(64) NOT NULL, "user_id" integer, CONSTRAINT "PK_29e8f8af58645b7a782e3694a1a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."users_role_enum" AS ENUM('admin', '')`);
        await queryRunner.query(`CREATE TABLE "users" ("created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "created_by" integer, "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), "updated_by" integer, "deleted_at" TIMESTAMP WITH TIME ZONE, "deleted_by" integer, "id" SERIAL NOT NULL, "name" character varying NOT NULL, "username" character varying NOT NULL, "password" character varying NOT NULL, "email" character varying NOT NULL, "role" "public"."users_role_enum" NOT NULL, CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "maps" ("created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "created_by" integer, "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), "updated_by" integer, "deleted_at" TIMESTAMP WITH TIME ZONE, "deleted_by" integer, "id" SERIAL NOT NULL, "title" character varying NOT NULL, "width" integer NOT NULL, "height" integer NOT NULL, "image_id" integer NOT NULL, "description" text NOT NULL, CONSTRAINT "PK_dddaabaf432b881f9f6e13bf9bd" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "unit_categories" ("created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "created_by" integer, "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), "updated_by" integer, "deleted_at" TIMESTAMP WITH TIME ZONE, "deleted_by" integer, "id" SERIAL NOT NULL, "name" character varying NOT NULL, "image_id" integer, "type" character varying NOT NULL, "base_price" numeric(18,6) NOT NULL DEFAULT '0', "additional_properties" jsonb NOT NULL DEFAULT '[]', "description" text, CONSTRAINT "PK_6246f84ea7782613f752c5e42b8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."units_status_enum" AS ENUM('available', 'booked', 'sold')`);
        await queryRunner.query(`CREATE TABLE "units" ("created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "created_by" integer, "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), "updated_by" integer, "deleted_at" TIMESTAMP WITH TIME ZONE, "deleted_by" integer, "id" uuid NOT NULL DEFAULT uuid_generate_v4(), "unit_number" character varying NOT NULL, "status" "public"."units_status_enum" NOT NULL DEFAULT 'available', "visual_data" jsonb NOT NULL DEFAULT '{}', "additional_properties" jsonb NOT NULL DEFAULT '[]', "price_override" numeric(15,2), "map_id" integer, "category_id" integer, CONSTRAINT "PK_5a8f2f064919b587d93936cb223" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "image_links" ("created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "created_by" integer, "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), "updated_by" integer, "deleted_at" TIMESTAMP WITH TIME ZONE, "deleted_by" integer, "id" SERIAL NOT NULL, CONSTRAINT "PK_26ff059fa2ca77f3c96546207e8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "images" ("created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "created_by" integer, "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), "updated_by" integer, "deleted_at" TIMESTAMP WITH TIME ZONE, "deleted_by" integer, "id" SERIAL NOT NULL, "original_name" character varying NOT NULL, "key" character varying NOT NULL, "mimetype" character varying NOT NULL, "size" integer NOT NULL, "image_link_id" integer NOT NULL, CONSTRAINT "PK_1fe148074c6a1a91b63cb9ee3c9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "loggers" ADD CONSTRAINT "FK_13849a49640d6a5834c2e766906" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "units" ADD CONSTRAINT "FK_9e32c3b951c8ac11c2627be27b4" FOREIGN KEY ("map_id") REFERENCES "maps"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "units" ADD CONSTRAINT "FK_c463dc078d49f155f24eeeacef5" FOREIGN KEY ("category_id") REFERENCES "unit_categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "images" ADD CONSTRAINT "FK_2f4af0bd6f628e0443fc4c21529" FOREIGN KEY ("image_link_id") REFERENCES "image_links"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "images" DROP CONSTRAINT "FK_2f4af0bd6f628e0443fc4c21529"`);
        await queryRunner.query(`ALTER TABLE "units" DROP CONSTRAINT "FK_c463dc078d49f155f24eeeacef5"`);
        await queryRunner.query(`ALTER TABLE "units" DROP CONSTRAINT "FK_9e32c3b951c8ac11c2627be27b4"`);
        await queryRunner.query(`ALTER TABLE "loggers" DROP CONSTRAINT "FK_13849a49640d6a5834c2e766906"`);
        await queryRunner.query(`DROP TABLE "images"`);
        await queryRunner.query(`DROP TABLE "image_links"`);
        await queryRunner.query(`DROP TABLE "units"`);
        await queryRunner.query(`DROP TYPE "public"."units_status_enum"`);
        await queryRunner.query(`DROP TABLE "unit_categories"`);
        await queryRunner.query(`DROP TABLE "maps"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
        await queryRunner.query(`DROP TABLE "loggers"`);
    }

}
