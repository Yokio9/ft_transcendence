import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import LifetimeScore from "@/src/components/LifetimeScore"
import FriendButton from "@/src/components/FriendButton"
import { useFriends } from "@/src/hooks/useFriends"
import { toast } from "sonner"

type OpponentInfo = {
	username: string;
	avatarUrl: string | null;
};


type Stats = {
  wins: number;
  losses: number;
  total: number;
  winrate: string;
  winstreak: number;
};

export function ScoreModal({ opponentId }: { opponentId: string | null }) {
	const [opponent, setOpponent] = useState<OpponentInfo | null>(null);
	const [requestSent, setRequestSent] = useState(false);
	const [stats, setStats] = useState<Stats | null>(null);
	const { sendRequest } = useFriends();

	useEffect(() => {
		setOpponent(null);
		setRequestSent(false);
		if (!opponentId) return;
		const token = localStorage.getItem("token") || "";
		fetch(`/api/users/${opponentId}`, {
			headers: token ? { Authorization: `Bearer ${token}` } : {},
		})
			.then(r => r.json())
			.then(data => {
				if (data.username) setOpponent(data);
			})
			.catch(() => {});
	}, [opponentId]);

	useEffect(() => {
		if (!opponentId) return;

		async function load() {
			const res = await fetch(`/api/stats/${opponentId}`);
			const data = await res.json();
			setStats(data);
		}

		load();
	}, [opponentId]);

	const handleFriendRequest = async () => {
		if (!opponentId) return;
		try {
			await sendRequest(opponentId);
			setRequestSent(true);
			toast.success("Demande d'ami envoyée !");
		} catch (err: any) {
			toast.error(err.message || "Erreur lors de l'envoi");
		}
	};


	return (
		<div>
			<Dialog>
				<DialogTrigger asChild>
					<Button
					className="border border-cyan-900 hover:cursor-pointer flex"
					variant="outline"
					size='lg'>
						Voir les statistiques de l&#39;adversaire
					</Button>
				</DialogTrigger>
				<DialogContent>
					<DialogHeader>
						<div className="flex flex-col items-center gap-3 pt-2">
							{opponent && (
								<>
									<img
										src={opponent.avatarUrl || "/themes/profil/icons/avatar_1.png"}
										alt={opponent.username}
										className="w-20 h-20 rounded-full border-2 border-white/30 object-cover shadow-lg"
									/>
									<p className="text-lg font-bold text-white">{opponent.username}</p>
								</>
							)}
						</div>
						<DialogTitle className="text-center">
							{opponent ? `Statistiques de : ${opponent.username}` : "Statistiques de l\u0027adversaire"}
						</DialogTitle>
						<DialogDescription className="text-center">
							Score cumulé sur l&#39;ensemble des matchs.
						</DialogDescription>
					</DialogHeader>
					<div className="text-white border rounded-lg overflow-y-auto max-h-130">
						{stats && <LifetimeScore stats={stats} />}
					</div>
					{opponentId && !requestSent && (
						<div className="flex justify-center items-center pt-2">
							<FriendButton action="add" onClick={handleFriendRequest} />
						</div>
					)}
				</DialogContent>
			</Dialog>
		</div>
	)
}
