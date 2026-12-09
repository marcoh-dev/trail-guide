import { queryAll, queryOne } from "./db.model";
import type { TParams } from "./db.model";
import type { TTableName } from "./types";

export async function slugExists(
	slug: string,
	table: TTableName,
	excludeId?: number,
): Promise<boolean> {
	let query = `
    SELECT 1
    FROM ${table}
    WHERE slug = @slug
  `;
	const params: TParams = { "@slug": slug };

	if (excludeId !== undefined) {
		query += " AND id != @excludeId";
		params["@excludeId"] = excludeId;
	}

	query += " LIMIT 1";

	const result = queryOne(query, params);

	return result !== undefined;
}

export async function getDatabaseStructure(): Promise<Array<{ name: string; sql: string }>> {
	return queryAll<{ name: string; sql: string }>(`
    SELECT name, sql
    FROM sqlite_master
    WHERE type = 'table'
    ORDER BY name;
  `);
}
