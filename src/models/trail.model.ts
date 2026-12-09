import { execute, queryAll, queryOne } from "./db.model";
import type { TParams } from "./db.model";
import type { ITrail, ITrailPrototype, TId, TTrailFilters } from "./types";

export async function getAllTrails(filters?: TTrailFilters): Promise<ITrail[]> {
	let query = `SELECT 
		trails.*, 
		regions.name as region_name,
		regions.country as region_country
	FROM trails
	INNER JOIN regions
	ON trails.region_id = regions.id`;

	const conditions: string[] = [];
	const params: TParams = {};

	if (filters?.difficulty) {
		conditions.push("difficulty = @difficulty");
		params["@difficulty"] = filters.difficulty;
	}

	if (filters?.region) {
		conditions.push("regions.slug = @region");
		params["@region"] = filters.region;
	}

	if (conditions.length > 0) {
		query += " WHERE " + conditions.join(" AND ");
	}

	return queryAll<ITrail>(query, params);
}

export async function getTrailBySlug(slug: string): Promise<ITrail | undefined> {
	return queryOne<ITrail>(
		`SELECT
		trails.*,
		regions.name AS region_name,
		regions.country AS region_country
	FROM trails
	INNER JOIN regions
	ON trails.region_id = regions.id
	WHERE trails.slug = @slug`,
		{
			"@slug": slug,
		},
	);
}

export async function getTrailById(id: number): Promise<ITrail | undefined> {
	return queryOne<ITrail>(
		`SELECT
		trails.*,
		regions.name AS region_name,
		regions.country AS region_country
	FROM trails
	INNER JOIN regions
	ON trails.region_id = regions.id
	WHERE trails.id = @id`,
		{
			"@id": id,
		},
	);
}

export async function getTrailsByRegionId(regionId: TId): Promise<ITrail[]> {
	return queryAll<ITrail>(
		`SELECT 
		trails.*, 
		regions.name as region_name,
		regions.country as region_country
	FROM trails
	INNER JOIN regions
	ON trails.region_id = regions.id
	WHERE region_id = @region_id`,
		{
			"@region_id": regionId,
		},
	);
}

export async function addTrail(data: ITrailPrototype): Promise<TId> {
	const result = execute(
		`INSERT INTO trails (
		region_id,
		title,
		slug,
		difficulty,
		distance_km,
		description,
		image_url,
		created_at
	) VALUES (
		@region_id,
		@title,
		@slug,
		@difficulty,
		@distance_km,
		@description,
		@image_url,
		@created_at
	 )`,
		{
			"@region_id": data.region_id,
			"@title": data.title,
			"@slug": data.slug,
			"@difficulty": data.difficulty,
			"@distance_km": data.distance_km,
			"@description": data.description ?? null,
			"@image_url": data.image_url ?? null,
			"@created_at": data.created_at,
		},
	);

	return Number(result.lastInsertRowid);
}

export async function updateTrail(id: number, data: ITrailPrototype): Promise<void> {
	execute(
		`UPDATE trails
    SET 
	 	region_id = @region_id,
		title = @title,
		slug = @slug,
		difficulty = @difficulty,
		distance_km = @distance_km,
		description = @description,
		image_url = @image_url
    WHERE id = @id`,
		{
			"@region_id": data.region_id,
			"@title": data.title,
			"@slug": data.slug,
			"@difficulty": data.difficulty,
			"@distance_km": data.distance_km,
			"@description": data.description ?? null,
			"@image_url": data.image_url ?? null,
			"@id": id,
		},
	);
}

export async function deleteTrail(id: number): Promise<boolean> {
	const result = execute(`DELETE FROM trails WHERE id = @id`, {
		"@id": id,
	});

	return Number(result.changes) > 0;
}
