'use client'
import { useTheme } from "@/src/context/ThemeContext";
import { useAuth } from "@/src/hooks";
import { useFriends } from "@/src/hooks";
import { useStats } from "@/src/hooks";
import Image from "next/image";
import VideoBackground from "@/src/components/VideoBackground";
import React, { useEffect, useState } from "react";
import { Tabs, TabsHeader, TabsBody, Tab, TabPanel } from "@material-tailwind/react";
import { Search, UserPlus, UserCheck, UserX } from "lucide-react";
import FriendInfo from "@/src/components/FriendInfo";
import FriendRequest from "@/src/components/FriendRequest";

export default function Profil() {
	const { theme } = useTheme();
	const { user, loading } = useAuth();
	const { getFriends, getPending, sendRequest, accept, reject, searchUsers, removeFriend } = useFriends();

	const { getUserStats } = useStats();
	const [friendsWithStats, setFriendsWithStats] = useState<any[]>([]);

	const [activeTab, setActiveTab] = useState("Friends");
	const [searchValue, setSearchValue] = useState("");
	const [friends, setFriends] = useState<any[]>([]);
	const [pending, setPending] = useState<any[]>([]);
	const [searchResults, setSearchResults] = useState<any[]>([]);
	const [searchLoading, setSearchLoading] = useState(false);
	const [feedback, setFeedback] = useState("");

	const isDark = theme !== 'themes';

	useEffect(() => {
		if (!user) return;
        getFriends().then(async (friends) => {
            const friendsStats = await Promise.all(
                friends.map(async (friend: any) => {
                    const stats = await getUserStats(friend.id);
                    return { ...friend, ...stats };
                })
            );
            setFriendsWithStats(friendsStats);
        }).catch(console.error);
        getPending().then(setPending).catch(console.error);
    }, [user]);

	useEffect(() => {
		if (activeTab !== "Search") return;
		if (searchValue.trim().length < 2) {
			setSearchResults([]);
			return;
		}
		setSearchLoading(true);
		searchUsers(searchValue)
			.then((res) => setSearchResults(Array.isArray(res) ? res : []))
			.catch(() => setSearchResults([]))
			.finally(() => setSearchLoading(false));
	}, [activeTab, searchValue]);

	const handleSendRequest = async (userId: string) => {
		try {
			await sendRequest(userId);
			setFeedback("Demande envoyée !");
			setSearchResults(prev => prev.filter(u => u.id !== userId));
		} catch (err: any) {
			setFeedback(err.message || "Erreur");
		}
		setTimeout(() => setFeedback(""), 3000);
	};

	const handleRemoveFriend = async (userId: string) => {
		await removeFriend(userId);
		getFriends().then(async (friends) => {
			const friendsStats = await Promise.all(
				friends.map(async (friend: any) => {
					const stats = await getUserStats(friend.id);
					return { ...friend, ...stats };
				})
			);
			setFriendsWithStats(friendsStats);
		});
	};

	const handleAccept = async (requestId: string) => {
		await accept(requestId);
		getFriends().then(setFriends);
		getPending().then(setPending);
	};

	const handleReject = async (requestId: string) => {
		await reject(requestId);
		getPending().then(setPending);
	};

	const cardClass = isDark
		? "backdrop-blur-md bg-black/40 border border-white/20"
		: "bg-cover bg-center border border-white/20";

	const textClass = isDark ? "text-white" : "text-gray-900";
	const mutedClass = isDark ? "text-white/50" : "text-gray-500";
	const dividerClass = isDark ? "border-white/20" : "border-gray-300";

	if (loading) return <p>Chargement...</p>;
	if (!user) return <p>Non connecté</p>;

	const data = [
		{
			label: "Amis",
			value: "Friends",
			content: (
				<div className="overflow-y-auto h-[30vh] flex flex-col">
					{friendsWithStats.length === 0 ? (
						<p className={`text-center py-4 ${mutedClass}`}>Aucun ami pour le moment</p>
					) : (
						friendsWithStats.map((friend) => (
							<FriendInfo
								key={friend.id}
								avatar={friend.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
								name={friend.username}
								wins={friend.wins ?? 0}
								losses={friend.losses ?? 0}
								link={`/profil/${friend.username}`}
								action="remove"
								onClick={() => handleRemoveFriend(friend.id)}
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
				<div className="overflow-y-auto h-[30vh] flex flex-col">
					{pending.length === 0 ? (
						<p className={`text-center py-4 ${mutedClass}`}>Pas de requêtes d&apos;amitié</p>
					) : (
						pending.map((req) => (
							<FriendRequest
								key={req.requestId}
								avatar={req.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
								name={req.username}
								wins={req.wins ?? 0}
								losses={req.losses ?? 0}
								link={`/profil/${req.id}`}
								onAccept={() => handleAccept(req.requestId)}
								onReject={() => handleReject(req.requestId)}
							/>
						))
					)}
				</div>
			)
		},
		{
			label: <Search className="h-5 w-5" />,
			value: "Search",
			content: (
				<div className="flex flex-col h-[30vh]">

					<div className="p-2">
						<div className={`flex items-center gap-2 rounded-xl px-3 py-2 border ${isDark ? "bg-white/10 border-white/20" : "bg-white/60 border-gray-200"}`}>
							<Search className={`h-4 w-4 shrink-0 ${mutedClass}`} />
								<input
									type="text"
									value={searchValue}
									onChange={(e) => setSearchValue(e.target.value)}
									placeholder="Rechercher un utilisateur..."
									className={`flex-1 bg-transparent outline-none text-sm ${textClass} placeholder:text-white/50`}
								/>
						</div>
						{feedback && (
							<p className={`text-xs mt-1 text-center ${feedback.includes("Erreur") ? "text-red-400" : "text-green-400"}`}>
								{feedback}
							</p>
						)}
					</div>

					<div className="overflow-y-auto flex-1 px-2">
						{searchLoading ? (
							<p className={`text-center py-4 text-sm ${mutedClass}`}>Recherche...</p>
						) : searchResults.length === 0 ? (
							<p className={`text-center py-4 text-sm ${mutedClass}`}>Aucun résultat</p>
						) : (
							searchResults.map((u) => (
								<div key={u.id} className={`flex items-center justify-between py-2 border-b ${dividerClass}`}>
									<div className="flex items-center gap-2">
										<div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20">
											<Image
												src={u.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
												alt={u.username}
												fill
												className="object-cover"
											/>
										</div>
										<span className={`text-sm font-medium ${textClass}`}>{u.username}</span>
									</div>
									<button
										onClick={() => handleSendRequest(u.id)}
										className={`p-1.5 rounded-lg transition-colors ${isDark ? "hover:bg-white/10 text-white/60 hover:text-white" : "hover:bg-gray-100 text-gray-500 hover:text-gray-900"}`}
										title="Envoyer une demande d'ami"
									>
										<UserPlus className="h-4 w-4" />
									</button>
								</div>
							))
						)}
					</div>
				</div>
			)
		},
	];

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