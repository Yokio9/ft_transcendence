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
	opponentColor
}: {
	result: string,
	playerAvatar: string,
	playerName: string,
	playerColor: string,
	opponentAvatar: string,
	opponentName: string,
	opponentColor: string
}) {
	const { theme } = useTheme();
	const resultColor = result === 'win' ? 'bg-green-400' : 'bg-red-500';
	return (
		<div className="flex border rounded-lg overflow-x-hidden border-transparent">
			<div className={`w-2 ${resultColor}`}></div>
			<div className="flex flex-1 justify-between max-h-15 p-3 bg-neutral-700">
				<Image
						src={`/${theme}/profil/icons/${playerAvatar}`}
						alt="Profil"
						width={20}
						height={20}
				/>
				<p className="self-center">{playerName}</p>
				<Circle color={playerColor}
					size="h-10 w-10
					[@media(width<=500px)]:h-5
					[@media(width<=500px)]:w-5">
				</Circle>
				<p className="self-center">VS</p>
				<Circle color={opponentColor}
					size="h-10 w-10
					[@media(width<=500px)]:h-5
					[@media(width<=500px)]:w-5">
				</Circle>
				<p className="self-center">{opponentName}</p>
				<Image
						src={`/${theme}/profil/icons/${opponentAvatar}`}
						alt="Profil"
						width={20}
						height={20}
				/>
			</div>
		</div>
	);
};