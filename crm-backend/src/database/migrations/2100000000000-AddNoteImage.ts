import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';
export class AddNoteImage2100000000000 implements MigrationInterface {
  name = 'AddNoteImage2100000000000';
  async up(q: QueryRunner) {
    const table = await q.getTable('user_notes');
    if (!table?.findColumnByName('imagePath'))
      await q.addColumn(
        'user_notes',
        new TableColumn({
          name: 'imagePath',
          type: 'varchar',
          length: '500',
          isNullable: true,
        }),
      );
  }
  async down(q: QueryRunner) {
    const table = await q.getTable('user_notes');
    if (table?.findColumnByName('imagePath'))
      await q.dropColumn('user_notes', 'imagePath');
  }
}
