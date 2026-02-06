'use client'
import { useTheme } from "@/src/context/ThemeContext";
import { useRouter } from "next/navigation";
import VideoBackground from "@/src/components/VideoBackground";
import Image from "next/image";
import Link from "next/link";

export default function Shop () {
	const { theme, setTheme } = useTheme();
	const router = useRouter();

	const handleThemeClick = (themeName: string) => {
		setTheme(themeName as any);
		router.push('/');
	};

	return (
	<>
		<div>
			<VideoBackground src={`/${theme}/tournois/videos/background.mp4`}/>
			<div className="flex flex-col items-center gap-y-6 absolute top-50 left-1/2 -translate-x-1/2">
				<h1 className="text-5xl font-bold text-black mb-1">Choisis ton monde</h1>
			</div>
		</div>
		<div className="flex flex-col items-center gap-y-6 pt-5">
		<div onClick={() => handleThemeClick('themes')} className="cursor-pointer">
			<Image
				src="/themes/shop/images/theme_1.png"
				alt="theme_1"
				width={300}
				height={200}
				style={{ width: "auto", height: "auto" }}
			/>
		</div>
		<div onClick={() => handleThemeClick('themes_2')} className="cursor-pointer">
			<Image
				src="/themes_2/shop/images/theme_2.png"
				alt="theme_2"
				width={300}
				height={200}
				style={{ width: "auto", height: "auto" }}
			/>
		</div>
		<div onClick={() => handleThemeClick('themes_3')} className="cursor-pointer">
			<Image
				src="/themes_3/shop/images/theme_3.png"
				alt="theme_3"
				width={300}
				height={200}
				style={{ width: "auto", height: "auto" }}
			/>
		</div>
		</div>
	</>
	)
}