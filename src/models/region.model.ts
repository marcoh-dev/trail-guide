import { queryAll, queryOne } from "./db.model";
import type { IRegion } from "./types";

export async function getAllRegions(): Promise<IRegion[]> {
	return queryAll<IRegion>("SELECT * FROM regions");
}

export async function getRegionBySlug(slug: string): Promise<IRegion | undefined> {
	const regions = queryAll<IRegion>(`SELECT * FROM regions WHERE slug = @slug`, {
		"@slug": slug,
	});
	return regions.find((region) => region.slug === slug);
}

export async function getRegionById(id: number): Promise<IRegion | undefined> {
	return queryOne<IRegion>(`SELECT * FROM regions WHERE id = @id`, {
		"@id": id,
	});
}
