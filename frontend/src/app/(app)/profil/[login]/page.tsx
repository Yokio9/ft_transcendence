'use client'
import { useTheme } from "@/src/context/ThemeContext";
import { useAuth } from "@/src/hooks";
import { useFriends } from "@/src/hooks";
import Image from "next/image"
import VideoBackground from "@/src/components/VideoBackground";
import React, { useEffect, useState } from "react";
import {
	Tabs,
	TabsHeader,
	TabsBody,
	Tab,
	TabPanel,
} from "@material-tailwind/react";
import { Search, CircleX, UserPlus } from "lucide-react";
import FriendInfo from "@/src/components/FriendInfo";
import FriendRequest from "@/src/components/FriendRequest";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput
} from "@/components/ui/input-group";

export default function Profil () {
	const { theme } = useTheme();
	const { user, loading } = useAuth();
	const { getFriends, getPending, sendRequest, accept, reject } = useFriends();

	const [activeTab, setActiveTab] = React.useState("Friends");
	const [searchValue, setSearchValue] = React.useState("");
    const [friends, setFriends] = useState<any[]>([]);
    const [pending, setPending] = useState<any[]>([]);

    useEffect(() => {
        if (user) {
            getFriends().then(setFriends).catch(console.error);
            getPending().then(setPending).catch(console.error);
        }
    }, [user]);

    const handleSendRequest = async () => {
        if (!searchValue.trim()) return;
        try {
            await sendRequest(searchValue.trim());
            setSearchValue("");
            alert("Demande envoyée !");
        } catch (err: any) {
            alert(err.message || "Erreur");
        }
    };

    const handleAccept = async (id: string) => {
        await accept(id);
        getFriends().then(setFriends);
        getPending().then(setPending);
    };

    const handleReject = async (id: string) => {
        await reject(id);
        getPending().then(setPending);
    };

	const data = [
		{
			label: "Amis",
			value: "Friends",
			content: (
				<div className="overflow-y-auto h-[30vh] [@media(width<=500px)]:w-[50vh] flex flex-col">
					{friends.length === 0 ? (
						<p>Aucun ami pour le moment</p>
					) : (
						friends.map((friend) => (
							<FriendInfo
								key={friend.id}
								avatar={friend.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
								name={friend.username}
								wins={friend.wins ?? 0}
								losses={friend.losses ?? 0}
								link={"#"}
								action="remove"
							/>
						))
					)}
				</div>
			)
		},
		{
			label: "Requêtes",
			value: "Requests",
			content: (
				<div className="overflow-y-auto h-[30vh] [@media(width<=500px)]:w-[50vh] flex flex-col">
					{pending.length === 0 ? (
						<p>Pas de requêtes d&apos;amitié</p>
					) : (
						pending.map((req) => (
							<FriendRequest
								key={req.id}
								avatar={req.user?.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
								name={req.user?.username || req.userId}
								wins={req.user?.wins ?? 0}
								losses={req.user?.losses ?? 0}
								link={"#"}
								onAccept={() => handleAccept(req.id)}
								onReject={() => handleReject(req.id)}
							/>
						))
					)}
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
								<UserPlus
									className="hover:cursor-pointer"
									onClick={handleSendRequest} />
							</InputGroupAddon>
						</InputGroup>
					</div>
				</div>
			)
		},
	];

	if (loading) return <p>Chargement...</p>;
    if (!user) return <p>Non connecté</p>;

	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`}/>
			<div className="h-full min-h-[50vh] m-5 w-full max-w-lg flex flex-col border border-white/20 rounded-3xl p-5 md:p-8 gap-2 backdrop-blur-md bg-black/40 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
				<div className="relative border-2 border-white/30 rounded-full bg-white overflow-hidden aspect-square w-32 shrink-0 self-center shadow-lg">
					<Image
						src={user.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
						alt="Profil"
						fill
						className="object-cover"
					/>
				</div>
				<div className="flex justify-between font-semibold text-white">
					<p>{user.username}</p>
					<div className="flex gap-2">
						<p>Status</p>
						<p className="text-green-400">En ligne</p>
					</div>
				</div>
				<p className="text-white/70">Membre depuis {new Date(user.createdAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</p>
				<div className="border border-white/20 my-5" />
				<Tabs value={activeTab} className="border border-white/20 rounded-lg">
					<TabsHeader
						className="rounded-none border-b border-white/20
						bg-transparent p-0"
						indicatorProps={{
							className:
								"bg-transparent border-b-2 border-white shadow-none rounded-none",
						}}
						placeholder={undefined}
					>
						{data.map(({ label, value }) => (
							<Tab
								key={value}
								value={value}
								onClick={() => setActiveTab(value)}
								className={`text-2xl py-3 ${
									activeTab !== value ? "text-white/40" : "text-white font-bold"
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
			</div>
		</>
	)
}
