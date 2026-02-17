'use client'
import NewTabLink from "./NewTabLink"
import { useTheme } from "@/src/context/ThemeContext";

export default function Footer() {
	const { theme } = useTheme();
	const isDark = theme === 'themes_2';
	return (
		<div className={`flex justify-between items-center text-md h-10 px-5 ${isDark ? "bg-white/20 backdrop-blur-sm text-white" : ""}`}>
			<NewTabLink login="dimatayi" />
			<NewTabLink login="jquinodo" />
			<NewTabLink login="aledos-s" />
			<NewTabLink login="rtari-ca" />
		</div>
	)
}
