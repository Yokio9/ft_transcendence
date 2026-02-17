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
			? "border-2 border-gray-200 bg-white shadow-lg cursor-pointer outline-yellow-200 hover:outline-2"
			: "border-2 border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed";

	return (
		<div className="flex flex-col m-5 w-[80vh] border border-white/20 rounded-4xl p-5 md:p-12 gap-2 bg-cover bg-center shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
			style={{ backgroundImage: "url('/themes/profil/images/background_profil.jpg')" }}>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="border-2 border-gray-200 rounded-full bg-white overflow-hidden flex justify-center items-center aspect-square w-32 shrink self-center shadow-lg">
				<Image
				src={user.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
				alt="Profil"
				width={100}
				height={60}
				/>
			</div>
			<div className="w-full pt-3">
				<p className="text-center font-bold tracking-tight text-indigo-600">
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
						className={`
						flex w-full justify-center rounded-xl px-10 py-4 text-xl font-bold transition-all duration-200
						${buttonStyle}`}>
							Enregistrer les modifications
						</button>
					</div>
				</form>
				<p className="mt-5 text-red-600 font-bold cursor-pointer hover:text-red-500 transition-colors text-right">Supprimer mon compte</p>
			</div>
		</div>
	)
}
