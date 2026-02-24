'use client'
import { useRouter } from "next/navigation"
import { useTheme } from "@/src/context/ThemeContext"
import VideoBackground from "@/src/components/VideoBackground"

export default function TermsOfService() {
	const router = useRouter();
	const { theme } = useTheme();
	const isDark = theme !== 'themes';

	const cardClass = isDark
		? "backdrop-blur-md bg-black/40 border border-white/20 text-white"
		: "backdrop-blur-md bg-white/30 border border-white/20 text-gray-700";

	const titleClass = isDark ? "text-white" : "text-gray-800";
	const headingClass = isDark ? "text-white" : "text-gray-800";
	const linkClass = isDark ? "text-indigo-400 hover:text-indigo-300" : "text-indigo-600 hover:text-indigo-500";

	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className={`flex flex-col px-8 md:px-20 py-12 rounded-2xl mx-auto max-w-2xl shadow-[0_4px_30px_rgba(0,0,0,0.3)] overflow-y-auto max-h-[85vh] ${cardClass}`}>

				<h1 className={`text-2xl font-bold mb-6 text-center ${titleClass}`}>Conditions d&apos;utilisation</h1>

				<div className="space-y-5 text-sm leading-relaxed">
					<section>
						<h2 className={`font-bold mb-1 ${headingClass}`}>1. Présentation du service</h2>
						<p>
							Connect4 (projet Transcendence) est une application web de jeu de Puissance 4 multijoueur
							développée dans le cadre du cursus de l&apos;école 42.
							L&apos;application permet de jouer en local, en ligne, contre une IA, en tournoi
							et visualiser une partie en ligne avec le mode spectateur.
						</p>
					</section>

					<section>
						<h2 className={`font-bold mb-1 ${headingClass}`}>2. Inscription et compte</h2>
						<ul className="list-disc ml-5 mt-1 space-y-1">
							<li>L&apos;inscription est gratuite et accessible via email ou OAuth 42.</li>
							<li>Vous êtes responsable de la confidentialité de vos identifiants.</li>
							<li>Un seul compte par utilisateur est autorisé.</li>
							<li>Le nom d&apos;utilisateur doit comporter entre 3 et 20 caractères.</li>
							<li>Le mot de passe doit comporter au moins 6 caractères.</li>
						</ul>
					</section>

					<section>
						<h2 className={`font-bold mb-1 ${headingClass}`}>3. Règles de conduite</h2>
						<p>En utilisant l&apos;application, vous vous engagez à :</p>
						<ul className="list-disc ml-5 mt-1 space-y-1">
							<li>Respecter les autres joueurs dans le chat et durant les parties.</li>
							<li>Ne pas tenter de tricher ou d&apos;exploiter des failles du système.</li>
							<li>Ne pas utiliser de langage offensant, discriminatoire ou menaçant.</li>
							<li>Ne pas créer de faux comptes ou usurper l&apos;identité d&apos;un autre utilisateur.</li>
						</ul>
					</section>

					<section>
						<h2 className={`font-bold mb-1 ${headingClass}`}>4. Propriété intellectuelle</h2>
						<p>
							L&apos;application, son code source, son design et ses contenus sont la propriété
							de l&apos;équipe de développement. Le projet est réalisé à des fins éducatives
							dans le cadre de l&apos;école 42.
						</p>
					</section>

					<section>
						<h2 className={`font-bold mb-1 ${headingClass}`}>5. Disponibilité du service</h2>
						<p>
							L&apos;application est fournie en l&apos;état, sans garantie de disponibilité permanente.
							En tant que projet éducatif, le service peut être interrompu, modifié ou
							arrêté à tout moment sans préavis.
						</p>
					</section>

					<section>
						<h2 className={`font-bold mb-1 ${headingClass}`}>6. Limitation de responsabilité</h2>
						<p>
							L&apos;équipe de développement ne saurait être tenue responsable des dommages
							directs ou indirects liés à l&apos;utilisation de l&apos;application. Ce projet
							est réalisé dans un cadre éducatif et n&apos;a pas vocation commerciale.
						</p>
					</section>

					<section>
						<h2 className={`font-bold mb-1 ${headingClass}`}>7. Modification des conditions</h2>
						<p>
							Ces conditions peuvent être mises à jour à tout moment. Les utilisateurs
							seront informés des modifications importantes lors de leur prochaine connexion.
						</p>
					</section>
				</div>

				<div className="mt-8 text-center">
					<button onClick={() => router.back()} className={`text-sm font-semibold cursor-pointer ${linkClass}`}>
						← Retour
					</button>
				</div>
			</div>
		</>
	)
}
