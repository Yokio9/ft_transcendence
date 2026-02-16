import Link from "next/link"
import Input from "@/src/components/Input"
import { mockLogin } from "./action"

export default function SignIn() {
	return (
		<div className="flex min-h-full flex-col justify-center px-8 md:px-20 py-12 rounded-2xl mx-auto
			bg-cover bg-center border border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
			style={{ backgroundImage: "url('/themes/profil/images/background_profil.jpg')" }}>
			<div className="w-full">
				<h2 className="text-center text-3xl/9 font-bold tracking-tight text-gray-800">
					Connexion
				</h2>
			</div>

			<div className="mt-10">
				<form action={mockLogin} className="space-y-6">
					<Input
						type="text"
						label="Login"
						name="login"
						autoComplete="username"
						placeholder="xniel"
						variant="light"
					/>
					<Input
						type="password"
						name="password"
						label="Mot de passe"
						passwordForgotten={true}
						autoComplete="current-password"
						placeholder="********"
						variant="light"
					/>

					<div>
						<button
							type="submit"
							className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 hover:cursor-pointer transition-colors duration-200"
						>
							Se connecter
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
						type="button"
						href="http://localhost:3001/auth/42"
						className="my-5 mx-auto flex justify-center rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-500 hover:cursor-pointer transition-colors duration-200"
					>
						Se connecter via l&#39;Intra 42
					</a>
				</div>

				<p className="text-center text-sm/6 text-gray-600">
					Vous n&#39;avez pas de compte ?{' '}
					<Link
						href='/signUp'
						className="font-semibold text-indigo-600 hover:text-indigo-500">S&#39;inscrire
					</Link>
				</p>
			</div>
		</div>
	)
}
