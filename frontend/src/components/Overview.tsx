import MatchScore from "./MatchScore";
import React from "react";
import {
	Tabs,
	TabsHeader,
	TabsBody,
	Tab,
	TabPanel,
} from "@material-tailwind/react";
import LifetimeScore from "./LifetimeScore";
import DayScore from "./DayScore";

// Ceci est hardcodé et fait office d'exemple
// Il faudra faire afficher l'historique des match dans un loop comme .map ou autre
// Il faudra également envoyer les vraies valeures à LifetimeScore et DayScore
export function Overview() {
	const [activeTab, setActiveTab] = React.useState("html");
	const data = [
		{
			label: "En ligne",
			value: "online",
			content: (
				<div className="text-white border rounded-lg overflow-hidden">
					<LifetimeScore />
					<div className="flex flex-col gap-3 bg-neutral-600 p-3">
						<DayScore />
						<MatchScore
							result="win"
							playerAvatar="avatar_1.png"
							playerName="Player123"
							playerColor="bg-yellow-300"
							opponentColor="bg-red-600"
							opponentName="RandomPlayer"
							opponentAvatar="avatar_1.png" />
						<MatchScore
							result="loss"
							playerAvatar="avatar_1.png"
							playerName="Player123"
							playerColor="bg-yellow-300"
							opponentColor="bg-red-600"
							opponentName="RandomPlayer"
							opponentAvatar="avatar_1.png" />
						<MatchScore
							result="loss"
							playerAvatar="avatar_1.png"
							playerName="Player123"
							playerColor="bg-yellow-300"
							opponentColor="bg-red-600"
							opponentName="RandomPlayer"
							opponentAvatar="avatar_1.png" />
					</div>
				</div>
			)
		},
		{
			label: "Tournois",
			value: "tournament",
			content: (
				<div className="text-white border rounded-lg overflow-hidden">
					<LifetimeScore />
					<div className="flex flex-col gap-3 bg-neutral-600 p-3">
						<DayScore />
						<MatchScore
							result="win"
							playerAvatar="avatar_1.png"
							playerName="Player123"
							playerColor="bg-yellow-300"
							opponentColor="bg-red-600"
							opponentName="RandomPlayer"
							opponentAvatar="avatar_1.png" />
						<MatchScore
							result="loss"
							playerAvatar="avatar_1.png"
							playerName="Player123"
							playerColor="bg-yellow-300"
							opponentColor="bg-red-600"
							opponentName="RandomPlayer"
							opponentAvatar="avatar_1.png" />
						<MatchScore
							result="loss"
							playerAvatar="avatar_1.png"
							playerName="Player123"
							playerColor="bg-yellow-300"
							opponentColor="bg-red-600"
							opponentName="RandomPlayer"
							opponentAvatar="avatar_1.png" />
					</div>
				</div>
			)
		},
	];
	return (
		<Tabs value={activeTab}>
			<TabsHeader
				className="rounded-none border-b border-blue-gray-50 bg-transparent p-0"
				indicatorProps={{
					className:
						"bg-transparent border-b-2 border-gray-900 shadow-none rounded-none",
				}}
			>
				{data.map(({ label, value }) => (
					<Tab
						key={value}
						value={value}
						onClick={() => setActiveTab(value)}
						className={activeTab === value ? "text-gray-900 text-2xl" : " text-2xl"}
					>
						{label}
					</Tab>
				))}
			</TabsHeader>
			<TabsBody>
				{data.map(({ value, content }) => (
					<TabPanel key={value} value={value}>
						{content}
					</TabPanel>
				))}
			</TabsBody>
		</Tabs>
	);
}