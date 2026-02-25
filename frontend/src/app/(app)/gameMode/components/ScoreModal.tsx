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


type Stats = {
  wins: number;
  losses: number;
  total: number;
  winrate: string;
  winstreak: number;
};

export function ScoreModal({ opponentId }: { opponentId: string | null }) {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    if (!opponentId) return;

    async function load() {
      const res = await fetch(`/stats/${opponentId}`);
      const data = await res.json();
      setStats(data);
    }

    load();
  }, [opponentId]);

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
						<DialogTitle className="text-center">Bilan des performances</DialogTitle>
						<DialogDescription className="text-center">
							Score cumulé sur l&#39;ensemble des matchs.
						</DialogDescription>
					</DialogHeader>
					<div className="text-white border rounded-lg overflow-y-auto max-h-130">
						{stats && <LifetimeScore stats={stats} />}
					</div>
				</DialogContent>
			</Dialog>
		</div>
	)
}
