'use client'
import { useTheme } from "@/src/context/ThemeContext";
import { useAuth } from "@/src/hooks";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { api } from "@/src/lib/api";
import Image from "next/image"
import Input from "@/src/components/Input"
import VideoBackground from "@/src/components/VideoBackground";

export default function Settings() {

	const { theme } = useTheme();
    const { user, loading, refreshUser } = useAuth();
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [message, setMessage] = useState("");

	const fileInputRef = useRef<HTMLInputElement>(null);
	const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

    useEffect(() => {
        if (!loading && !user) router.push("/");
        if (user) setUsername(user.username);
    }, [loading, user, router]);
	
	if (loading || !user) return <p>Chargement...</p>;

	const hasChanges = user.username !== username;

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

	const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;

		setAvatarPreview(URL.createObjectURL(file));

		const token = localStorage.getItem('token');
		const formData = new FormData();
		formData.append('avatar', file);

		await fetch('/api/users/me/avatar', {
			method: 'POST',
			body: formData,
			headers: { Authorization: `Bearer ${token}` }
		});

		await refreshUser();
		window.dispatchEvent(new Event('avatar-updated'));
	};

	return (
		<div className="flex flex-col m-5 w-[80vh] border border-white/20 rounded-4xl p-5 md:p-12 gap-2 bg-cover bg-center shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
			style={{ backgroundImage: "url('/themes/profil/images/background_profil.jpg')" }}>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
				<div
					className="border-2 border-gray-200 rounded-full bg-white overflow-hidden flex justify-center items-center aspect-square w-32 shrink self-center shadow-lg cursor-pointer relative group"
					onClick={() => fileInputRef.current?.click()}>
					<img
						src={avatarPreview || user.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
						alt="Profil"
						width={100}
						style={{ height: "auto", width: "100%" }}
					/>
					<div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
						<span className="text-white text-xs font-bold text-center">Changer photo</span>
					</div>
					<input
						ref={fileInputRef}
						type="file"
						accept="image/*"
						className="hidden"
						onChange={handleAvatarChange}
					/>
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
