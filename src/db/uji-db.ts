import { getDb } from './index';

export async function ujiDatabase(): Promise<string> {
  try {
    const db = await getDb();

    const tabel = await db.getAllAsync<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type='table' AND name LIKE 'tabel_%' ORDER BY name"
    );

    const indeks = await db.getAllAsync<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%'"
    );

    const versi = await db.getFirstAsync<{ user_version: number }>(
      'PRAGMA user_version;'
    );

    const fk = await db.getFirstAsync<{ foreign_keys: number }>(
      'PRAGMA foreign_keys;'
    );

    const laporan =
      `TABEL: ${tabel.length}/14\n` +
      `INDEKS: ${indeks.length}\n` +
      `SCHEMA_VERSION: ${versi?.user_version}\n` +
      `FOREIGN_KEYS: ${fk?.foreign_keys === 1 ? 'ON' : 'OFF'}\n` +
      `DAFTAR: ${tabel.map((t) => t.name).join(', ')}`;

    console.log('=== UJI DATABASE ===\n' + laporan);
    return laporan;
  } catch (e) {
    const err = `GAGAL: ${e instanceof Error ? e.message : String(e)}`;
    console.error('=== UJI DATABASE ===\n' + err);
    return err;
  }
}
