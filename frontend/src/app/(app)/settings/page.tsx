'use client'
import { useTheme } from "@/src/context/ThemeContext";
import { useAuth } from "@/src/hooks";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/src/lib/api";
import Image from "next/image"
import Input from "@/src/components/Input"
import VideoBackground from "@/src/components/VideoBackground";

export default function Settings() {

	const { theme } = useTheme();
	const { user, loading } = useAuth();
	const router = useRouter();
	const [username, setUsername] = useState("");
	const [message, setMessage] = useState("");

	useEffect(() => {
		if (!loading && !user) router.push("/");
		if (user) setUsername(user.username);
	}, [loading, user, router]);

	if (loading || !user) return <p>Chargement...</p>;

	const hasChanges = username !== user.username;

	const handleSave = async (e: React.FormEvent) => {
		e.preventDefault();
		setMessage("");
		try {
			const token = localStorage.getItem("token");
			await api.patch("/users/me", { username }, token!);
			setMessage("Modifications enregistrées !");
		} catch (err: any) {
			setMessage(err.message || "Erreur");
		}
	};

	const buttonStyle = hasChanges
		? "bg-indigo-600 text-white shadow-lg cursor-pointer hover:bg-indigo-500"
		: "bg-white/10 text-white/40 cursor-not-allowed";

	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="flex flex-col m-5 w-full max-w-lg border border-white/20 rounded-3xl p-6 md:p-10 gap-2 backdrop-blur-md bg-black/40 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
				<div className="relative border-2 border-white/30 rounded-full bg-white overflow-hidden aspect-square w-32 shrink-0 self-center shadow-lg">
					<Image
						src={user.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
						alt="Profil"
						fill
						className="object-cover"
					/>
				</div>
				<div className="w-full pt-3">
					<p className="text-center font-bold tracking-tight text-indigo-400 hover:text-indigo-300 cursor-pointer transition-colors">
						Modifier mon avatar
					</p>
				</div>
				<div className="mt-5">
					<form onSubmit={handleSave} className="space-y-6">
						<Input
							type="text"
							label="Login"
							name="username"
							value={username}
							onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
						/>
						<Input
							type="email"
							label="Adresse email"
							name="email"
							value={user.email}
							disabled
						/>
						{/* Database ne prends pas encore en charge les changements de pass, pas besoin pour OAuth, a voir prochaine reunion
						<Input
							type="password"
							label="Mot de passe actuel"
							name="password"
							variant="light"
						/>
						<Input
							type="password"
							label="Nouveau mot de passe"
							name="password"
							variant="light"
						/>
						*/}

						{message && <p className="text-sm text-indigo-400">{message}</p>}

						<div>
							<button
								type="submit"
								disabled={!hasChanges}
								className={`flex w-full justify-center rounded-xl px-10 py-4 text-lg font-bold transition-all duration-200 ${buttonStyle}`}
							>
								Enregistrer les modifications
							</button>
						</div>
					</form>
					<p className="mt-5 text-red-500 font-bold cursor-pointer hover:text-red-400 transition-colors text-right">
						Supprimer mon compte
					</p>
				</div>
			</div>
		</>
	)
}
