import { MigrationInterface, QueryRunner } from 'typeorm';

export class BackfillExtensionKind1750200000000 implements MigrationInterface {
  name = 'BackfillExtensionKind1750200000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    // Verlängerungen, die VOR der kind='extension'-Logik gebucht wurden, haben
    // noch kind='sale' und bleiben deshalb fälschlich "In Arbeit" (sie haben
    // keine eigene Miet-Zeile zum Reifen). Hier nachträglich als 'extension'
    // markieren → werden sofort auszahlbar, konsistent mit neuen Verlängerungen.
    await queryRunner.query(`
      UPDATE commissions
      SET kind = 'extension'
      WHERE (kind IS NULL OR kind <> 'extension')
        AND order_id IN (SELECT id FROM orders WHERE is_extension = TRUE)
    `);
  }

  async down(): Promise<void> {
    // Keine Rückabwicklung — der frühere Zustand ('sale') war ein Fehler.
  }
}
