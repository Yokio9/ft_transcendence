'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Image from "next/image"
import VideoBackground from "@/src/components/VideoBackground";
import { mockUser } from "@/mockData/mockUser";
import React from "react";
import {
	Tabs,
	TabsHeader,
	TabsBody,
	Tab,
	TabPanel,
} from "@material-tailwind/react";
import { Search } from "lucide-react";
import FriendButton from "@/src/components/FriendButton";

export default function Profil () {
	const { theme } = useTheme();
	const [activeTab, setActiveTab] = React.useState("Friends");
	const data = [
		{
			label: "Amis",
			value: "Friends",
			content: (
				<div className="overflow-y-auto h-[30vh]
				[@media(width<=500px)]:w-[50vh]
				flex flex-col">
					<div className="py-2 p px-5 flex items-center justify-between">
						<div className="flex items-center gap-3">
							<Image
							src={`/${theme}/profil/icons/avatar_1.png`}
							alt="Profil"
							width={40}
							height={40}
							/>
							<div className="">
								<div>
									Meteor
								</div>
								<p className="text-gray-500">30V 12D</p>
							</div>
						</div>
						<FriendButton action="add" />
					</div>
					<div className="border py-2 p px-5">
						Munchkin
					</div>
					<div className="border py-2 p px-5">
						Stax
					</div>
					<div className="border py-2 p px-5">
						Buzz
					</div>
					<div className="border py-2 p px-5">
						Izu
					</div>
					<div className="border py-2 p px-5">
						DH
					</div>
				</div>
			)
		},
		{
			label: "Requêtes",
			value: "Request",
			content: (
				<div className="overflow-y-auto h-[30vh] [@media(width<=500px)]:w-[50vh]">
					Pas de requêtes d&apos;amitié
				</div>
			)
		},
		{
			label: <Search className="h-8" />,
			value: "Requests",
			content: (
				<div className="overflow-y-auto h-[30vh] [@media(width<=500px)]:w-[50vh]">
					Écrivez le login d&apos;un ami
				</div>
			)
		},
	];

	return (
		<div className="h-full min-h-[50vh] m-5 w-[80vh] flex flex-col border border-black rounded-4xl p-5 gap-2">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`}/>
			<div className="border rounded-full border-black overflow-hidden flex justify-center items-center aspect-square w-32 shrink self-center">
				<Image
				src={`/${theme}/profil/icons/avatar_1.png`}
				alt="Profil"
				width={100}
				height={60}
				/>
			</div>
			<div className="flex justify-between font-semibold">
				<p>{mockUser.login}</p>
				<div className="flex gap-2">
					<p>Status</p>
					<p className="text-green-600">En ligne</p>
				</div>
			</div>
			<p>Membre depuis {mockUser.signUpDate}</p>
			<div className="border border-gray-500 my-5" />
			<Tabs value={activeTab} className="border border-black
			rounded-lg">
				<TabsHeader
					className="rounded-none border-b border-blue-gray-50
					bg-transparent p-0"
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
							className={`text-2xl py-3 ${
								activeTab !== value ? "text-gray-500" : ""
							}`}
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
		</div>
	)
}
