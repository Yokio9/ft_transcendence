import Link from "next/link"
import Input from "@/src/components/Input"

export default function SignUp() {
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
				<form action="#" className="space-y-6">
					<Input
						type="text"
						label="Login"
						name="login"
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

					<div>
						<button
							type="submit"
							className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 hover:cursor-pointer transition-colors duration-200"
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
						type="button"
						href="http://localhost:3001/auth/42"
						className="my-5 mx-auto flex justify-center rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-500 hover:cursor-pointer transition-colors duration-200"
					>
						S&#39;inscrire via l&#39;intra 42
					</a>
				</div>

				<p className="text-center text-sm/6 text-gray-600">
					Vous avez déjà un compte ?{' '}
					<Link
						href='/signIn'
						className="font-semibold text-indigo-600 hover:text-indigo-500">Se connecter
					</Link>
				</p>
			</div>
		</div>
	)
}
