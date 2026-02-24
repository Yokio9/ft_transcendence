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
import { Search, UserPlus } from "lucide-react";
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
	const { getFriends, getPending, sendRequest, accept, reject, removeFriend } = useFriends();

	const [activeTab, setActiveTab] = React.useState("Friends");
	const [searchValue, setSearchValue] = React.useState("");
    const [friends, setFriends] = useState<any[]>([]);
    const [pending, setPending] = useState<any[]>([]);

	const refreshLists = () => {
		getFriends().then(setFriends).catch(console.error);
		getPending().then(setPending).catch(console.error);
	};

    useEffect(() => {
        if (user) {
            refreshLists();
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
        refreshLists();
    };

    const handleReject = async (id: string) => {
        await reject(id);
        refreshLists();
    };

	const handleRemoveFriend = async (friendId: string) => {
		await removeFriend(friendId);
		refreshLists();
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
								link={`/profil/${friend.username}`}
								action="remove"
								onAction={() => handleRemoveFriend(friend.id)}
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
								key={req.requestId}
								avatar={req.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
								name={req.username}
								lastSeenAt={req.lastSeenAt}
								link={`/profil/${req.username}`}
								onAccept={() => handleAccept(req.requestId)}
								onReject={() => handleReject(req.requestId)}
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

	const isDark = theme !== 'themes';

	const cardClass = isDark
		? "backdrop-blur-md bg-black/40 border border-white/20"
		: "bg-cover bg-center border border-white/20";

	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`}/>
			<div className={`h-full min-h-[50vh] m-5 w-full max-w-lg flex flex-col rounded-3xl p-5 md:p-8 gap-2 shadow-[0_4px_30px_rgba(0,0,0,0.3)] ${cardClass}`}
				style={!isDark ? { backgroundImage: "url('/themes/profil/images/background_profil.jpg')" } : undefined}>
				<div className={`relative border-2 rounded-full bg-white overflow-hidden aspect-square w-32 shrink-0 self-center shadow-lg ${isDark ? "border-white/30" : "border-gray-200"}`}>
					<Image
						src={user.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
						alt="Profil"
						fill
						className="object-cover"
					/>
				</div>
				<div className={`flex justify-between items-center font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
					<p className="text-lg">{user.username}</p>
					<span className={`text-sm font-bold px-3 py-1 rounded-full ${
						isDark
							? "bg-green-500/20 text-green-400 border border-green-400/30"
							: "bg-green-500 text-white shadow-md"
					}`}>
						En ligne
					</span>
				</div>
				<div className={`inline-flex self-start rounded-xl px-4 py-2 text-sm font-medium ${
					isDark
						? "text-white/70"
						: "backdrop-blur-md bg-white/40 border border-white/40 text-gray-700 shadow-sm"
				}`}>
					Membre depuis {new Date(user.createdAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
				</div>
				<div className={`border my-4 ${isDark ? "border-white/20" : "border-gray-300"}`} />
				<Tabs value={activeTab} className={`rounded-lg ${
					isDark
						? "border border-white/20"
						: "backdrop-blur-md bg-white/30 border border-white/40 shadow-sm"
				}`}>
					<TabsHeader
						className={`rounded-none border-b bg-transparent p-0 ${isDark ? "border-white/20" : "border-white/40"}`}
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
									activeTab !== value
										? (isDark ? "text-white/40" : "text-gray-400")
										: (isDark ? "text-white font-bold" : "text-gray-900 font-bold")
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
