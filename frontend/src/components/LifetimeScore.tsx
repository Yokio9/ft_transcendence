import { useEffect, useState } from "react";

type Stats = {
  wins: number;
  losses: number;
  total: number;
  winrate: string;
  winstreak: number;
};

type Props = {
  userId: string;
  variant?: "dark" | "light";
};

export default function LifetimeScore({ userId, variant = "light" }: Props) {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    if (!userId) return;
    fetch(`/api/stats/${userId}`, { credentials: "include" })
      .then(res => {
        const text = res.text();
        return text.then(t => {
          try { return JSON.parse(t); }
          catch { throw new Error("Le serveur a renvoyé une réponse invalide."); }
        });
      })
      .then(data => setStats(data))
      .catch(() => {});
  }, [userId]);

  if (!userId) return <div className="p-3 text-center text-gray-400">Aucun adversaire détecté.</div>;
  if (!stats) return <div>Chargement...</div>;

	const isDark = variant === "dark";
	const labelClass = isDark ? "text-white/50 text-sm font-semibold" : "text-gray-500 text-sm font-semibold";
	const valueClass = isDark ? "font-bold text-white" : "font-bold text-gray-900";
	const bgClass = isDark ? "bg-white/10 backdrop-blur-md rounded-lg" : "bg-white/60 backdrop-blur-md rounded-lg";

	return (
		<div className={`flex justify-between gap-x-10 p-3 flex-wrap ${bgClass}`}>
		<div>
			<p className={labelClass}>Victoires</p>
			<p className={valueClass}>{stats.wins}V</p>
		</div>
		<div>
			<p className={labelClass}>Défaites</p>
			<p className={valueClass}>{stats.losses}D</p>
		</div>
		<div>
			<p className={labelClass}>Taux de victoire</p>
			<p className={valueClass}>{stats.winrate}%</p>
		</div>
		<div className="flex gap-x-10">
			<div>
			<p className={labelClass}>Parties jouées</p>
			<p className={valueClass}>{stats.total}</p>
			</div>
			<div>
			<p className={labelClass}>Série</p>
			<p className={valueClass}>{stats.winstreak}</p>
			</div>
		</div>
		</div>
	);
};