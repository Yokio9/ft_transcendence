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
	const { user, loading, logout, refreshUser } = useAuth();
	const router = useRouter();
	const [username, setUsername] = useState("");
	const [message, setMessage] = useState("");
	const [showDeleteModal, setShowDeleteModal] = useState(false);
	const [deleting, setDeleting] = useState(false);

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

		await refreshUser();
    };

	const handleDeleteAccount = async () => {
		setDeleting(true);
		try {
			const token = localStorage.getItem("token");
			await api.delete("/users/me", token!);
			logout();
			router.push("/");
		} catch {
			setMessage("Erreur lors de la suppression du compte");
			setTimeout(() => setMessage(""), 5000);
			setShowDeleteModal(false);
		} finally {
			setDeleting(false);
		}
	};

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

	const isDark = theme !== 'themes';
	const inputVariant = isDark ? "dark" : "light";

	const cardClass = isDark
		? "backdrop-blur-md bg-black/40 border border-white/20"
		: "bg-cover bg-center border border-white/20";

	const buttonStyle = hasChanges
		? (isDark
			? "bg-indigo-600 text-white shadow-lg cursor-pointer hover:bg-indigo-500"
			: "border-2 border-gray-200 bg-white shadow-lg cursor-pointer outline-yellow-200 hover:outline-2")
		: (isDark
			? "bg-white/10 text-white/40 cursor-not-allowed"
			: "border-2 border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed");

	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className={`flex flex-col m-5 w-full max-w-lg rounded-3xl p-6 md:p-10 gap-2 shadow-[0_4px_30px_rgba(0,0,0,0.3)] ${cardClass}`}
				style={!isDark ? { backgroundImage: "url('/themes/profil/images/background_profil.jpg')" } : undefined}>
				<div className={`relative border-2 rounded-full bg-white overflow-hidden aspect-square w-32 shrink-0 self-center shadow-lg ${isDark ? "border-white/30" : "border-gray-200"} group`}
                    onClick={() => fileInputRef.current?.click()}>
                    <Image
                        src={avatarPreview || user.avatarUrl || `/${theme}/profil/icons/avatar_1.png`}
                        alt="Profil"
                        fill
                        className="absolute inset-0 w-full h-full object-cover object-center"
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
							variant={inputVariant}
							onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
						/>
						<Input
							type="email"
							label="Adresse email"
							name="email"
							value={user.email}
							variant={inputVariant}
							disabled
						/>

						{message && (
						<div className={`px-4 py-3 rounded-xl text-center font-semibold transition-all duration-300 ${
							message.includes("Erreur")
								? "bg-red-100 border border-red-400 text-red-700"
								: isDark
									? "bg-indigo-500/20 border border-indigo-400/40 text-indigo-300"
									: "bg-green-100 border border-green-400 text-green-700"
						}`}>
							{message.includes("Erreur") ? "⚠ " : "✓ "}{message}
						</div>
					)}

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
				<div className="mt-5 flex justify-end">
					<button
						type="button"
						onClick={() => setShowDeleteModal(true)}
						className={`font-bold cursor-pointer transition-all ${
							isDark
								? "text-red-500 hover:text-red-400"
								: "text-red-600 backdrop-blur-md bg-white/40 border border-white/40 rounded-xl px-5 py-2 shadow-sm hover:bg-red-50/60"
						}`}
					>
						Supprimer mon compte
					</button>
				</div>
				</div>
			</div>
			{showDeleteModal && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
					<div className={`rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl ${
						isDark
							? "bg-gray-900 border border-white/20 text-white"
							: "bg-white border border-gray-200 text-gray-900"
					}`}>
						<h2 className="text-xl font-bold mb-3">Supprimer mon compte</h2>
						<p className={`mb-6 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
							Cette action est irréversible. Toutes vos données seront supprimées définitivement.
							Êtes-vous sûr de vouloir continuer ?
						</p>
						<div className="flex gap-3 justify-end">
							<button
								type="button"
								onClick={() => setShowDeleteModal(false)}
								disabled={deleting}
								className={`px-5 py-2.5 rounded-xl font-semibold transition-all ${
									isDark
										? "bg-white/10 hover:bg-white/20 text-white"
										: "bg-gray-100 hover:bg-gray-200 text-gray-700"
								}`}
							>
								Annuler
							</button>
							<button
								type="button"
								onClick={handleDeleteAccount}
								disabled={deleting}
								className="px-5 py-2.5 rounded-xl font-semibold bg-red-600 text-white hover:bg-red-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
							>
								{deleting ? "Suppression..." : "Supprimer"}
							</button>
						</div>
					</div>
				</div>
			)}
		</>
	)
}
