import { MigrationInterface, QueryRunner } from "typeorm";

export class AddImageColumnsToUnitTable1772608344359 implements MigrationInterface {
    name = 'AddImageColumnsToUnitTable1772608344359'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "units" ADD "image_id" integer`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "units" DROP COLUMN "image_id"`);
    }

}
