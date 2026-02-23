'use client'
import { useRouter } from "next/navigation"

export default function PrivacyPolicy() {
	const router = useRouter();
	return (
		<div className="flex flex-col px-8 md:px-20 py-12 rounded-2xl mx-auto max-w-2xl
			backdrop-blur-md bg-white/30 border border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.3)] overflow-y-auto max-h-[85vh]">

			<h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Politique de confidentialité</h1>

			<div className="space-y-5 text-sm text-gray-700 leading-relaxed">
				<section>
					<h2 className="font-bold text-gray-800 mb-1">1. Introduction</h2>
					<p>
						Cette politique de confidentialité décrit comment Connect4 (projet Transcendence) collecte,
						utilise et protège vos données personnelles lorsque vous utilisez notre application.
						Ce projet a été réalisé dans le cadre du cursus de l&apos;école 42.
					</p>
				</section>

				<section>
					<h2 className="font-bold text-gray-800 mb-1">2. Données collectées</h2>
					<p>Nous collectons les données suivantes :</p>
					<ul className="list-disc ml-5 mt-1 space-y-1">
						<li><strong>Inscription classique :</strong> adresse email, nom d&apos;utilisateur et mot de passe (stocké de manière chiffrée).</li>
						<li><strong>Connexion via OAuth 42 :</strong> email, login 42 et photo de profil fournis par l&apos;API de l&apos;Intra 42.</li>
						<li><strong>Données de jeu :</strong> historique des parties, scores, statistiques et classement.</li>
						<li><strong>Messages de chat :</strong> messages échangés en jeu entre les joueurs (non stockés, uniquement pendant la partie).</li>
					</ul>
				</section>

				<section>
					<h2 className="font-bold text-gray-800 mb-1">3. Utilisation des données</h2>
					<p>Vos données sont utilisées pour :</p>
					<ul className="list-disc ml-5 mt-1 space-y-1">
						<li>Authentifier votre compte et sécuriser votre session.</li>
						<li>Afficher votre profil, avatar et statistiques de jeu.</li>
						<li>Gérer le système d&apos;amis et les interactions entre joueurs.</li>
						<li>Alimenter le classement et l&apos;historique des parties.</li>
					</ul>
				</section>

				<section>
					<h2 className="font-bold text-gray-800 mb-1">4. Stockage et sécurité</h2>
					<p>
						Les données sont stockées dans une base de données PostgreSQL locale, accessible
						uniquement depuis l&apos;environnement Docker du projet. Les mots de passe sont
						chiffrés de manière sécurisée (hachage bcrypt). Les sessions sont gérées
						par des jetons d&apos;authentification (JWT) qui évitent de retransmettre
						vos identifiants. Toutes les communications sont chiffrées via HTTPS (SSL/TLS).
					</p>
				</section>

				<section>
					<h2 className="font-bold text-gray-800 mb-1">5. Partage des données</h2>
					<p>
						Aucune donnée personnelle n&apos;est partagée avec des tiers. La seule communication
						externe est l&apos;authentification OAuth avec l&apos;API de 42 (api.intra.42.fr),
						qui est initiée par l&apos;utilisateur.
					</p>
				</section>

				<section>
					<h2 className="font-bold text-gray-800 mb-1">6. Vos droits</h2>
					<p>Vous avez le droit de :</p>
					<ul className="list-disc ml-5 mt-1 space-y-1">
						<li>Consulter et modifier vos informations de profil.</li>
						<li>Changer votre nom d&apos;utilisateur et votre avatar.</li>
						<li>Demander la suppression de votre compte et de vos données.</li>
					</ul>
				</section>

				<section>
					<h2 className="font-bold text-gray-800 mb-1">7. Contact</h2>
					<p>
						Pour toute question concernant vos données personnelles, contactez
						l&apos;équipe de développement via les profils listés en bas de l&apos;application.
					</p>
				</section>
			</div>

			<div className="mt-8 text-center">
				<button onClick={() => router.back()} className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 cursor-pointer">
					← Retour
				</button>
			</div>
		</div>
	)
}
