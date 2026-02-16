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
import { Search, CircleX } from "lucide-react";
import FriendInfo from "@/src/components/FriendInfo";
import FriendRequest from "@/src/components/FriendRequest";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput
} from "@/components/ui/input-group";

export default function Profil () {
	const { theme } = useTheme();
	const [activeTab, setActiveTab] = React.useState("Friends");
	const [searchValue, setSearchValue] = React.useState("");
	const data = [
		{
			label: "Amis",
			value: "Friends",
			content: (
				<div className="overflow-y-auto h-[30vh]
				[@media(width<=500px)]:w-[50vh]
				flex flex-col">
					<FriendInfo avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Stax"
						wins={30}
						losses={12}
						link="#"
						action="remove"/>
					<FriendInfo avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Buzz"
						wins={30}
						losses={12}
						link="#"
						action="remove"/>
					<FriendInfo avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Izu"
						wins={30}
						losses={12}
						link="#"
						action="remove"/>
					<FriendInfo avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Meteor"
						wins={30}
						losses={12}
						link="#"
						action="remove"/>
					<FriendInfo avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Munchkin"
						wins={30}
						losses={12}
						link="#"
						action="remove"/>
				</div>
			)
		},
		{
			label: "Requêtes",
			value: "Requests",
			content: (
				<div className="overflow-y-auto h-[30vh]
				[@media(width<=500px)]:w-[50vh]
				flex flex-col">
					<FriendRequest avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Crashies"
						wins={30}
						losses={12}
						link="#" />
					<FriendRequest avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Boaster"
						wins={30}
						losses={12}
						link="#" />
				</div>
			)
		},
		{
			label: <Search className="h-8" />,
			value: "Search",
			content: (
				<div className="overflow-y-auto h-[30vh] [@media(width<=500px)]:w-[50vh]
				flex flex-col">
					<div className="p-2">
						<InputGroup>
							<InputGroupInput
								onChange={(e) => {setSearchValue(e.target.value)}}
								value={searchValue}
								placeholder="Écrivez un login" />
							<InputGroupAddon>
								<Search />
							</InputGroupAddon>
							<InputGroupAddon align="inline-end">
								<CircleX
									className="hover:cursor-pointer"
									onClick={() => {setSearchValue("")}} />
							</InputGroupAddon>
						</InputGroup>
					</div>
					<FriendInfo avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Valyn"
						wins={30}
						losses={12}
						link="#"
						action="add"/>
					<FriendInfo avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Leaf"
						wins={30}
						losses={12}
						link="#"
						action="add"/>
					<FriendInfo avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Jawgemo"
						wins={30}
						losses={12}
						link="#"
						action="add"/>
					<FriendInfo avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Trent"
						wins={30}
						losses={12}
						link="#"
						action="add"/>
					<FriendInfo avatar={`/${theme}/profil/icons/avatar_1.png`}
						name="Babybay"
						wins={30}
						losses={12}
						link="#"
						action="add"/>
				</div>
			)
		},
	];

	return (
		<div className="h-full min-h-[50vh] m-5 w-[80vh] flex flex-col border border-white/20 rounded-4xl p-5 md:p-8 gap-2 bg-cover bg-center shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
			style={{ backgroundImage: "url('/themes/profil/images/background_profil.jpg')" }}>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`}/>
			<div className="border-2 border-gray-200 rounded-full bg-white overflow-hidden flex justify-center items-center aspect-square w-32 shrink self-center shadow-lg">
				<Image
				src={`/${theme}/profil/icons/avatar_1.png`}
				alt="Profil"
				width={100}
				height={60}
				/>
			</div>
			<div className="flex justify-between items-start text-gray-900 drop-shadow-[0_0_3px_rgba(255,255,255,0.8)]">
				<p className="text-2xl font-extrabold">{mockUser.login}</p>
				<span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
					En ligne
				</span>
			</div>
			<p className="text-gray-700 font-semibold drop-shadow-[0_0_3px_rgba(255,255,255,0.8)]">Membre depuis {mockUser.signUpDate}</p>
			<div className="border border-gray-400 my-5" />
			<Tabs value={activeTab} className="border border-gray-300 bg-white/60 backdrop-blur-sm
			rounded-lg">
				<TabsHeader
					className="rounded-none border-b border-gray-300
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
								activeTab !== value ? "text-gray-400" : "text-gray-900 font-bold"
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
