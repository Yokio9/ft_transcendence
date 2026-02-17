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
	const { user, loading } = useAuth();
	const { getFriends, getPending, sendRequest, accept, reject } = useFriends();
	const [activeTab, setActiveTab] = React.useState("Friends");
	const [searchValue, setSearchValue] = React.useState("");
    const [friends, setFriends] = useState<any[]>([]);
    const [pending, setPending] = useState<any[]>([]);
    const [searchLogin, setSearchLogin] = useState("");


    useEffect(() => {
        if (user) {
            getFriends().then(setFriends).catch(console.error);
            getPending().then(setPending).catch(console.error);
        }
    }, [user]);

    const handleSendRequest = async () => {
        if (!searchLogin.trim()) return;
        try {
            await sendRequest(searchLogin.trim());
            setSearchLogin("");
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
                <div className="overflow-y-auto h-[30vh]">
                    {friends.length === 0 ? (
                        <p>Aucun ami pour le moment</p>
                    ) : (
                        friends.map((friend) => (
                            <div key={friend.id} className="flex items-center gap-2 p-2">
                                <span>{friend.username}</span>
                            </div>
                        ))
                    )}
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
                <div className="overflow-y-auto h-[30vh]">
                    {pending.length === 0 ? (
                        <p>Pas de requêtes d&apos;amitié</p>
                    ) : (
                        pending.map((req) => (
                            <div key={req.id} className="flex items-center justify-between p-2">
                                <span>{req.user?.username || req.userId}</span>
                                <div className="flex gap-2">
                                    <button onClick={() => handleAccept(req.id)} className="text-green-600">Accepter</button>
                                    <button onClick={() => handleReject(req.id)} className="text-red-600">Refuser</button>
                                </div>
                            </div>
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

	if (loading) return <p>Chargement...</p>;
    if (!user) return <p>Non connecté</p>;

	return (
		<div className="h-full min-h-[50vh] m-5 w-[80vh] flex flex-col border border-black rounded-4xl p-5 gap-2">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`}/>
			<div className="border rounded-full border-black overflow-hidden flex justify-center items-center aspect-square w-32 shrink self-center">
				<Image
				src={user.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
				alt="Profil"
				width={100}
				height={100}
				style={{ height: "auto" }}
				/>
			</div>
			<div className="flex justify-between font-semibold">
				<p>{user.username}</p>
				<div className="flex gap-2">
					<p>Status</p>
					<p className="text-green-600">En ligne</p>
				</div>
			</div>
			<p>Membre depuis {new Date(user.createdAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</p>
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
