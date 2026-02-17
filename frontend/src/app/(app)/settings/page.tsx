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

	const hasChanges = user !== user.username;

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
			? "bg-indigo-500 text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 hover:cursor-pointer"
			: "text-gray-500 bg-white/5";

	return (
		<div className="flex flex-col bg-gray-900 m-5 w-[80vh] border border-black rounded-4xl p-5 md:p-12 gap-2">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="border rounded-full bg-white overflow-hidden flex justify-center items-center aspect-square w-32 shrink self-center">
				<Image
				src={user.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
				alt="Profil"
				width={100}
				height={60}
				/>
			</div>
			<div className="w-full pt-3">
				<p className="text-center font-bold tracking-tight text-cyan-400">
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
					/>
					<Input
						type="password"
						label="Nouveau mot de passe"
						name="password"
					/>
					*/}

					{message && <p className="text-sm text-indigo-400">{message}</p>}

					<div>
						<button
						type="submit"
						disabled={!hasChanges}
						className={`
						flex w-full justify-center rounded-md px-3 py-1.5 text-sm/6 font-bold
						${buttonStyle}`}>
							Enregistrer les modifications
						</button>
					</div>
				</form>
				<p className="mt-5 text-red-500 font-bold">Supprimer mon compte</p>
			</div>
		</div>
	)
}
