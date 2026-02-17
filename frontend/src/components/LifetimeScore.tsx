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
		<div className="flex justify-between gap-x-10 p-3 flex-wrap bg-white/60 backdrop-blur-md rounded-lg">
		<div>
			<p className="text-gray-500 text-sm font-semibold">Victoires</p>
			<p className="font-bold text-gray-900">{stats.wins}V</p>
		</div>
		<div>
			<p className="text-gray-500 text-sm font-semibold">Défaites</p>
			<p className="font-bold text-gray-900">{stats.losses}D</p>
		</div>
		<div>
			<p className="text-gray-500 text-sm font-semibold">Taux de victoire</p>
			<p className="font-bold text-gray-900">{stats.winrate}%</p>
		</div>
		<div className="flex gap-x-10">
			<div>
			<p className="text-gray-500 text-sm font-semibold">Parties jouées</p>
			<p className="font-bold text-gray-900">{stats.total}</p>
			</div>
			<div>
			<p className="text-gray-500 text-sm font-semibold">Série</p>
			<p className="font-bold text-gray-900">-</p> {/* TODO: winStreak*/}
			</div>
		</div>
		</div>
	);
};