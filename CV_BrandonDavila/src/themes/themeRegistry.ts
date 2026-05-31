import type { ThemeType } from "@/types/ThemeType";

export interface ThemeDefinition {
	id: ThemeType;

	name: string;

	icon: string;
}

export const themes: ThemeDefinition[] = [
	{
		id: "forest",
		name: "Forest",
		icon: "🌲"
	},
	{
		id: "snow",
		name: "Snow",
		icon: "❄️"
	},
	{
		id: "chess",
		name: "Chess",
		icon: "♟️"
	}
];

/* Idea
{
	id: "forest",
	layout: ForestLayout,
	navbar: ForestNavbar,
	projectCard: ForestProjectCard
    ...
}
*/