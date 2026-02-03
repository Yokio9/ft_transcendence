import React from "react";
import {
	Tabs,
	TabsHeader,
	TabsBody,
	Tab,
	TabPanel,
} from "@material-tailwind/react";

export function UnderlineTabs() {
	const [activeTab, setActiveTab] = React.useState("html");
	const data = [
		{
			label: "En ligne",
			value: "online",
			desc: (
				<div>
					<div className="flex gap-10">
						<div className="flex flex-col justify-between">
							<p>Win / Loss</p>
							<p>15W 5L</p>
						</div>
						<div className="flex flex-col justify-between">
							<p>Win rate</p>
							<p>75%</p>
						</div>
						<div className="flex flex-col justify-between">
							<p>Games played</p>
							<p>20</p>
						</div>
						<div className="flex flex-col justify-between">
							<p>Streak</p>
							<p>3</p>
						</div>
					</div>
					<div className="flex justify-between">
						<div className="flex gap-2">
							<p>4 février</p>
							<p>|</p>
							<p>6 matches</p>
						</div>
						<div className="flex gap-2">
							<p>4W 2L</p>
							<p>|</p>
							<p>Win rate : 66%</p>
						</div>
					</div>
				</div>
			)
		},
		{
			label: "Tournois",
			value: "tournament",
			desc: `Because it's about motivating the doers. Because I'm here
			to follow my dreams and inspire other people to follow their dreams, too.`,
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
						className={activeTab === value ? "text-gray-900" : ""}
					>
						{label}
					</Tab>
				))}
			</TabsHeader>
			<TabsBody>
				{data.map(({ value, desc }) => (
					<TabPanel key={value} value={value}>
						{desc}
					</TabPanel>
				))}
			</TabsBody>
		</Tabs>
	);
}