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
export function Overview({ userId }: { userId: string }) {
	const [activeTab, setActiveTab] = React.useState("online");
	const data = [
		{
			label: "En ligne",
			value: "online",
			content: (
				<div className="text-white border rounded-lg overflow-y-auto h-[55vh] [@media(width<=500px)]:w-[50vh]">
					<LifetimeScore userId={userId} />
					<DayScore />
					<DayScore />
				</div>
			)
		},
		{
			label: "Tournois",
			value: "tournament",
			content: (
				<div className="text-white border rounded-lg overflow-y-auto h-[55vh] my-0 [@media(width<=500px)]:w-[50vh]">
					<LifetimeScore userId={userId}/>
					<DayScore />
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
				placeholder={undefined}
			>
				{data.map(({ label, value }) => (
					<Tab
						key={value}
						value={value}
						onClick={() => setActiveTab(value)}
						className={activeTab === value ? "text-gray-900 text-2xl" : " text-2xl"}
						placeholder={undefined}
					>
						{label}
					</Tab>
				))}
			</TabsHeader>
			<TabsBody
			>
				{data.map(({ value, content }) => (
					<TabPanel key={value} value={value}>
						{content}
					</TabPanel>
				))}
			</TabsBody>
		</Tabs>
	);
}