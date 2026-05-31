import { useThemeStore } from "@/store/useThemeStore";

export const useTheme = () => {
	const { theme } =
		useThemeStore();

	return theme;
};