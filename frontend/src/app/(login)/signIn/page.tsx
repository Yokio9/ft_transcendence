'use client'
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useAuth } from "@/src/hooks"
import Input from "@/src/components/Input"

export default function SignIn() {
    const { login } = useAuth();
    const router = useRouter();
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        const formData = new FormData(e.currentTarget);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        try {
            await login(email, password);
            router.push('/gameMode');
        } catch (err: any) {
            setError(err.message || "Identifiants invalides");
        }
    };

	return (
		<div className="flex min-h-full flex-col justify-center px-8 md:px-20 py-16 rounded-3xl mx-auto">
			<div className="w-full">
				<h2 className="text-center text-3xl/9 font-bold tracking-tight text-white">Connexion</h2>
			</div>

			<div className="mt-10">
				<form onSubmit={handleSubmit} className="space-y-6">
					<Input
                        type="email"
                        label="Email"
                        name="email"
                        autoComplete="email"
                        placeholder="xniel@email.ch"
					/>
					<Input
						type="password"
						name="password"
						label="Mot de passe"
						passwordForgotten={true}
						autoComplete="current-password"
						placeholder="********"
					/>

					{error && <p className="text-red-500 text-sm">{error}</p>}

					<div>
						<button
							type="submit"
							className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 hover:cursor-pointer"
						>
							Se connecter
						</button>
					</div>
				</form>

				<div className="mt-6">
					<div className="relative">
						<div className="absolute inset-0 flex items-center">
							<div className="w-full border-t border-gray-600"></div>
						</div>
						<div className="relative flex justify-center text-sm">
							<span className="bg-gray-900 px-2 text-gray-400">OU</span>
						</div>
					</div>

					<a
						type="button"
						href="https://localhost:8443/auth/42"
						className="my-5 mx-auto flex justify-center rounded-md bg-emerald-700 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-900 hover:cursor-pointer"
					>
						Se connecter via l&#39;Intra 42
					</a>
				</div>

				<p className="text-center text-sm/6 text-gray-400">
					Vous n&#39;avez pas de compte ?{' '}
					<Link
						href='/signUp'
						className="font-semibold text-indigo-400 hover:text-indigo-300">S&#39;inscrire
					</Link>
				</p>
			</div>
		</div>
	)
}
