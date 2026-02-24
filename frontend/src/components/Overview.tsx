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
export function Overview({ userId, variant = "light" }: { userId: string; variant?: "dark" | "light" }) {
	const [activeTab, setActiveTab] = React.useState("online");
	const isDark = variant === "dark";

	const data = [
		{
			label: "En ligne",
			value: "online",
			content: (
				<div className={`overflow-y-auto h-[55vh] [@media(width<=500px)]:w-[50vh] ${isDark ? "text-white" : "text-gray-900"}`}>
					<LifetimeScore userId={userId} variant={variant} />
					<DayScore variant={variant} />
					<DayScore variant={variant} />
				</div>
			)
		},
		{
			label: "Tournois",
			value: "tournament",
			content: (
				<div className={`overflow-y-auto h-[55vh] my-0 [@media(width<=500px)]:w-[50vh] ${isDark ? "text-white" : "text-gray-900"}`}>
					<LifetimeScore userId={userId} variant={variant} />
					<DayScore variant={variant} />
				</div>
			)
		},
	];
	return (
		<Tabs value={activeTab} className={`border rounded-lg ${isDark ? "border-white/20" : "border-gray-300"}`}>
			<TabsHeader
				className={`rounded-none border-b bg-transparent p-0 ${isDark ? "border-white/20" : "border-gray-300"}`}
				indicatorProps={{
					className: `bg-transparent border-b-2 shadow-none rounded-none ${isDark ? "border-white" : "border-gray-900"}`,
				}}
				placeholder={undefined}
			>
				{data.map(({ label, value }) => (
					<Tab
						key={value}
						value={value}
						onClick={() => setActiveTab(value)}
						className={`text-2xl py-3 ${
							activeTab === value
								? (isDark ? "text-white font-bold" : "text-gray-900 font-bold")
								: (isDark ? "text-white/40" : "text-gray-400")
						}`}
						placeholder={undefined}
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