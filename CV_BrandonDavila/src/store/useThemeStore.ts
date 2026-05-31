import { create } from "zustand";
import type { ThemeType } from "@/types/ThemeType";

interface ThemeState {
	theme: ThemeType;

	setTheme: (
		theme: ThemeType
	) => void;
}

export const useThemeStore =
	create<ThemeState>((set) => ({
		theme: "forest",

		setTheme: (theme) =>
			set({
				theme
			})
	}));