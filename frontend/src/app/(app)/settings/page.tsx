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
			? "bg-indigo-500 text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 hover:cursor-pointer"
			: "text-gray-500 bg-white/5";

	return (
		<div className="flex flex-col bg-gray-900 m-5 w-[80vh] border border-black rounded-4xl p-5 md:p-12 gap-2">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="border rounded-full bg-white overflow-hidden flex justify-center items-center aspect-square w-32 shrink self-center">
				<Image
				src={`/${theme}/profil/icons/avatar_1.png`}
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
				<form action="#" className="space-y-6">
					<Input
						type="text"
						label="Login"
						name="login"
						value={login}
						onChange={handleLoginChange}
					/>
					<Input
						type="email"
						label="Adresse email"
						name="email"
						value={email}
						onChange={handleEmailChange}
					/>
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
					<div>
						<button
						type="submit"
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
