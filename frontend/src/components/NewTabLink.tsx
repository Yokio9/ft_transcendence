export default function NewTabLink ({login}: {login:string}) {
	return (
		<a href={`https://profile.intra.42.fr/users/${login}`}
		target="_blank"
		rel='noopener noreferrer' >
			{login}
		</a>
	)
}