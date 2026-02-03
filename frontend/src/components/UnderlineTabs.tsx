import Image from "next/image";
import { useTheme } from "@/src/context/ThemeContext";
import Circle from "../app/gameMode/components/Circle";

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
	const { theme } = useTheme();
	const data = [
		{
			label: "En ligne",
			value: "online",
			desc: (
				<div className="text-white border rounded-lg overflow-hidden">
					<div className="flex justify-between gap-10 p-3 bg-neutral-500">
						<div className="flex flex-col justify-between">
							<p className="text-gray-300">Win / Loss</p>
							<p>15W 5L</p>
						</div>
						<div>
							<p className="text-gray-300">Win rate</p>
							<p>75%</p>
						</div>
						<div>
							<p className="text-gray-300">Games played</p>
							<p>20</p>
						</div>
						<div>
							<p className="text-gray-300">Streak</p>
							<p>1</p>
						</div>
					</div>
					<div className="flex flex-col gap-3 bg-neutral-600 p-3">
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
						<div className="flex border rounded-lg overflow-x-hidden border-transparent">
							<div className="w-2 bg-green-400"></div>
							<div className="flex flex-1 justify-between max-h-15 p-3 bg-neutral-700">
								<Image
										src={`/${theme}/profil/icons/avatar_1.png`}
										alt="Profil"
										width={20}
										height={20}
								/>
								<p className="self-center">Player123</p>
								<Circle color="bg-red-600" size="h-10 w-10"></Circle>
								<p className="self-center">VS</p>
								<Circle color="bg-yellow-300" size="h-10 w-10"></Circle>
								<p className="self-center">RandomPlayer</p>
								<Image
										src={`/${theme}/profil/icons/avatar_1.png`}
										alt="Profil"
										width={20}
										height={20}
								/>
							</div>
						</div>
						<div className="flex border rounded-lg overflow-x-hidden border-transparent">
							<div className="w-2 bg-red-500"></div>
							<div className="flex flex-1 justify-between max-h-15 p-3 bg-neutral-700">
								<Image
										src={`/${theme}/profil/icons/avatar_1.png`}
										alt="Profil"
										width={20}
										height={20}
								/>
								<p className="self-center">Player123</p>
								<Circle color="bg-red-600" size="h-10 w-10"></Circle>
								<p className="self-center">VS</p>
								<Circle color="bg-yellow-300" size="h-10 w-10"></Circle>
								<p className="self-center">RandomPlayer</p>
								<Image
										src={`/${theme}/profil/icons/avatar_1.png`}
										alt="Profil"
										width={20}
										height={20}
								/>
							</div>
						</div>
						<div className="flex border rounded-lg overflow-x-hidden border-transparent">
							<div className="w-2 bg-red-500"></div>
							<div className="flex flex-1 justify-between max-h-15 p-3 bg-neutral-700">
								<Image
										src={`/${theme}/profil/icons/avatar_1.png`}
										alt="Profil"
										width={20}
										height={20}
								/>
								<p className="self-center">Player123</p>
								<Circle color="bg-red-600" size="h-10 w-10"></Circle>
								<p className="self-center">VS</p>
								<Circle color="bg-yellow-300" size="h-10 w-10"></Circle>
								<p className="self-center">RandomPlayer</p>
								<Image
										src={`/${theme}/profil/icons/avatar_1.png`}
										alt="Profil"
										width={20}
										height={20}
								/>
							</div>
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
						className={activeTab === value ? "text-gray-900 text-2xl" : " text-2xl"}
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