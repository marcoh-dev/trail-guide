import { DatabaseSync } from "node:sqlite";
import type { SQLInputValue, StatementResultingChanges } from "node:sqlite";

import { DB_PATH } from "@/config/constants";

export type TParams = Record<string, SQLInputValue>;

let db: DatabaseSync | null = null;

export function connectDB(): DatabaseSync {
	db = new DatabaseSync(DB_PATH);
	return db;
}

function getDB(): DatabaseSync {
	if (!db) {
		throw new Error("Database not connected. Call connectDB() first.");
	}
	return db;
}

export function queryOne<T>(sql: string, params: TParams = {}): T | undefined {
	return getDB().prepare(sql).get(params) as T | undefined;
}

export function queryAll<T>(sql: string, params: TParams = {}): T[] {
	return getDB().prepare(sql).all(params) as T[];
}

export function execute(sql: string, params: TParams = {}): StatementResultingChanges {
	return getDB().prepare(sql).run(params);
}

export function closeDB(): void {
	if (db) {
		db.close();
		db = null;
	}
}
