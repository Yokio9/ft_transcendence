import { useEffect, useState } from "react";

type Stats = {
  wins: number;
  losses: number;
  total: number;
  winrate: string;	// back renvoit winrate.toFixe(2)
  //streak: number;		// pas fait dans le back
};

type Props = {
  userId: string;
};

export default function LifetimeScore({ userId }: Props) {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch(`/api/stats/${userId}`, { credentials: "include" })
      .then(res => res.json())
      .then(data => setStats(data));
  }, [userId]);

  if (!stats) return <div>Chargement...</div>;

	return (
		<div className="flex justify-between gap-x-10 p-3 bg-neutral-500 flex-wrap">
		<div>
			<p className="text-gray-300">Victoires</p>
			<p>{stats.wins}V</p>
		</div>
		<div>
			<p className="text-gray-300">Défaites</p>
			<p>{stats.losses}D</p>
		</div>
		<div>
			<p className="text-gray-300">Taux de victoire</p>
			<p>{stats.winrate}%</p>
		</div>
		<div className="flex gap-x-10">
			<div>
			<p className="text-gray-300">Parties jouées</p>
			<p>{stats.total}</p>
			</div>
			<div>
			<p className="text-gray-300">Série</p>
			<p>-</p> {/* TODO: winStreak*/}
			</div>
		</div>
		</div>
	);
};