export default function Example() {
	return (
		<div className="flex min-h-full flex-col justify-center px-8 md:px-20 py-16 rounded-3xl bg-gray-800 mx-auto">
			<div className="w-full">
				<h2 className="text-center text-3xl/9 font-bold tracking-tight text-white">Se connecter</h2>
			</div>

			<div className="mt-10">
				<form action="#" method="POST" className="space-y-6">
					<div>
						<label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
							Adresse email
						</label>
						<div className="mt-2">
							<input
								id="email"
								name="email"
								type="email"
								required
								autoComplete="email"
								className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
							/>
						</div>
					</div>

					<div>
						<div className="flex items-center justify-between">
							<label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">
								Mot de passe
							</label>
							<div className="text-sm">
								<a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
									Mot de passe oublié ?
								</a>
							</div>
						</div>
						<div className="mt-2">
							<input
								id="password"
								name="password"
								type="password"
								required
								autoComplete="current-password"
								className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
							/>
						</div>
					</div>

					<div>
						<button
							type="submit"
							className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 hover:cursor-pointer"
						>
							Connexion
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

						<button
							type="button"
							className="my-5 mx-auto flex justify-center rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700 hover:cursor-pointer"
						>
							Intra 42
						</button>
				</div>

				<p className="text-center text-sm/6 text-gray-400">
					Vous n&#39;avez pas de compte ?{' '}
					<a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
						S&#39;inscrire
					</a>
				</p>
			</div>
		</div>
	)
}
