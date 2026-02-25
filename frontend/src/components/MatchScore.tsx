import Image from "next/image";
import { useTheme } from "@/src/context/ThemeContext";
import Circle from "../app/(app)/gameMode/components/Circle";

export default function MatchScore({
	result,
	playerAvatar,
	playerName,
	playerColor,
	opponentAvatar,
	opponentName,
	opponentColor,
	variant = "light"
}: {
	result: string,
	playerAvatar: string,
	playerName: string,
	playerColor: string,
	opponentAvatar: string,
	opponentName: string,
	opponentColor: string,
	variant?: "dark" | "light"
}) {
	const { theme } = useTheme();
	const isDark = variant === "dark";
	const resultColor = result === 'win' ? 'bg-green-400' : 'bg-red-500';

	console.log("[Name]:", playerName);
	console.log("[Avatar]:", playerAvatar);
	return (
		<div className="flex border rounded-lg overflow-x-hidden border-transparent">
			<div className={`w-2 ${resultColor}`}></div>
			<div className={`flex flex-1 justify-between items-center p-3 backdrop-blur-md ${isDark ? "bg-white/10" : "bg-white/60"}`}>
				<Image
						src={playerAvatar}
						alt="Profil"
						width={32}
						height={32}
						className="rounded-full object-cover w-8 h-8 shrink-0"
				/>
				<p className={`self-center ${isDark ? "text-white" : ""}`}>{playerName}</p>
				<Circle color={playerColor}
					size="h-10 w-10
					[@media(width<=500px)]:h-5
					[@media(width<=500px)]:w-5"
					flat>
				</Circle>
				<p className={`self-center font-bold ${isDark ? "text-white/60" : "text-gray-700"}`}>VS</p>
				<Circle color={opponentColor}
					size="h-10 w-10
					[@media(width<=500px)]:h-5
					[@media(width<=500px)]:w-5"
					flat>
				</Circle>
				<p className={`self-center ${isDark ? "text-white" : ""}`}>{opponentName}</p>
				<Image
						src={opponentAvatar}
						alt="Profil"
						width={32}
						height={32}
						className="rounded-full object-cover w-8 h-8 shrink-0"
				/>
			</div>
		</div>
	);
};