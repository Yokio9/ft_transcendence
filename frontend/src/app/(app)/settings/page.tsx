'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Image from "next/image"
import Input from "@/src/components/Input"
import { mockUser } from "@/mockData/mockUser";
import VideoBackground from "@/src/components/VideoBackground";
import { useState } from "react";

export default function Settings() {
	const [login, setLogin] = useState(mockUser.login);
	const [email, setEmail] = useState(mockUser.email);
	const { theme } = useTheme();

	function handleLoginChange(event: React.ChangeEvent<HTMLInputElement>) {
		setLogin(event.target.value);
	}

	function handleEmailChange(event: React.ChangeEvent<HTMLInputElement>) {
		setEmail(event.target.value);
	}

	const hasChanges = login !== mockUser.login || email !== mockUser.email;

	const buttonStyle = hasChanges
			? "border-2 border-gray-200 bg-white shadow-lg cursor-pointer outline-yellow-200 hover:outline-2"
			: "border-2 border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed";

	return (
		<div className="flex flex-col m-5 w-[80vh] border border-white/20 rounded-4xl p-5 md:p-12 gap-2 bg-cover bg-center shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
			style={{ backgroundImage: "url('/themes/profil/images/background_profil.jpg')" }}>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="border-2 border-gray-200 rounded-full bg-white overflow-hidden flex justify-center items-center aspect-square w-32 shrink self-center shadow-lg">
				<Image
				src={`/${theme}/profil/icons/avatar_1.png`}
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
				<form action="#" className="space-y-6">
					<Input
						type="text"
						label="Login"
						name="login"
						value={login}
						onChange={handleLoginChange}
						variant="light"
					/>
					<Input
						type="email"
						label="Adresse email"
						name="email"
						value={email}
						onChange={handleEmailChange}
						variant="light"
					/>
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
					<div>
						<button
						type="submit"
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
