'use client'
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useAuth } from "@/src/hooks"
import Input from "@/src/components/Input"

export default function SignUp() {
    const { register } = useAuth();
    const router = useRouter();
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        const formData = new FormData(e.currentTarget);
        const username = formData.get('username') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        try {
            await register(email, username, password);
            router.push('/gameMode');
        } catch (err: any) {
            setError(err.message || "Erreur lors de l'inscription");
        }
    };

	return (
		<div className="flex min-h-full flex-col justify-center px-8 md:px-20 py-12 rounded-2xl mx-auto
			bg-cover bg-center border border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
			style={{ backgroundImage: "url('/themes/profil/images/background_profil.jpg')" }}>
			<div className="w-full">
				<h2 className="text-center text-3xl/9 font-bold tracking-tight text-gray-800">
					Inscription
				</h2>
			</div>

			<div className="mt-10">
				<form onSubmit={handleSubmit} className="space-y-6">
					<Input
						type="text"
						label="Login"
						name="username"
						autoComplete="username"
						placeholder="xniel"
						variant="light"
					/>
					<Input
						type="email"
						label="Adresse email"
						name="email"
						autoComplete="email"
						placeholder="xniel@email.ch"
						variant="light"
					/>
					<Input
						type="password"
						label="Mot de passe"
						name="password"
						autoComplete="current-password"
						placeholder="********"
						variant="light"
					/>

					{error && (
						<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-center font-semibold">
							{error}
						</div>
					)}

					<div>
						<button
							type="submit"
							className="flex w-full justify-center border-2 border-gray-200 bg-white rounded-xl text-xl py-4 px-10 shadow-lg cursor-pointer outline-yellow-200 hover:outline-2 transition-all duration-200"
						>
							S&#39;inscrire
						</button>
					</div>
				</form>

				<div className="mt-6">
					<div className="relative">
						<div className="absolute inset-0 flex items-center">
							<div className="w-full border-t border-gray-400"></div>
						</div>
						<div className="relative flex justify-center text-sm">
							<span className="bg-white/70 px-3 py-0.5 rounded-full text-gray-600">OU</span>
						</div>
					</div>

					<a
						href="/auth/42"
						className="mt-5 flex w-full justify-center border-2 border-gray-200 bg-white rounded-xl text-xl py-4 px-10 shadow-lg cursor-pointer outline-yellow-200 hover:outline-2 transition-all duration-200"
					>
						S&#39;inscrire via l&#39;intra 42
					</a>
				</div>

			<div className="mt-4 backdrop-blur-md bg-white/40 border border-white/40 rounded-xl px-4 py-3 text-center">
				<p className="text-sm/6 text-gray-700">
					Vous avez déjà un compte ?{' '}
					<Link
						href='/signIn'
						className="font-semibold text-indigo-600 hover:text-indigo-500">Se connecter
					</Link>
				</p>
				<p className="mt-1 text-xs text-gray-500">
					<Link href="/privacy" className="hover:text-gray-700 underline">Confidentialité</Link>
					{' · '}
					<Link href="/terms" className="hover:text-gray-700 underline">CGU</Link>
				</p>
			</div>
			</div>
		</div>
	)
}
