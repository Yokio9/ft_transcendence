'use client'
import NewTabLink from "./NewTabLink"
import { useTheme } from "@/src/context/ThemeContext";

export default function Footer() {
	const { theme } = useTheme();
	const isLight = theme === 'themes';
	return (
		<div className={`flex justify-between items-center text-md font-bold h-10 px-5 ${isLight ? "text-black" : "text-white"}`}>
			<NewTabLink login="dimatayi" />
			<NewTabLink login="jquinodo" />
			<NewTabLink login="aledos-s" />
			<NewTabLink login="rtari-ca" />
		</div>
	)
}
