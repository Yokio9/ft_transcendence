import Link from "next/link"
import Input from "@/src/components/Input"
import { mockLogin } from "./action"

export default function SignIn() {
	return (
		<div className="flex min-h-full flex-col justify-center px-8 md:px-20 py-16 rounded-3xl bg-gray-800 mx-auto">
			<div className="w-full">
				<h2 className="text-center text-3xl/9 font-bold tracking-tight text-white">Connexion</h2>
			</div>

			<div className="mt-10">
				<form action={mockLogin} className="space-y-6">
					<Input
						type="text"
						label="Login"
						name="login"
						autoComplete="username"
						placeholder="xniel"
					/>
					<Input
						type="password"
						name="password"
						label="Mot de passe"
						passwordForgotten={true}
						autoComplete="current-password"
						placeholder="********"
					/>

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
							<span className="bg-slate-800 px-2 text-gray-400">OU</span>
						</div>
					</div>

					<a
						type="button"
						href="http://localhost:3001/auth/42"
						className="my-5 mx-auto flex justify-center rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700 hover:cursor-pointer"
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
