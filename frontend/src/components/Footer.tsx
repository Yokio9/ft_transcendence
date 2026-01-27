import NewTabLink from "./NewTabLink"

export default function Footer() {
	return (
		<div className="flex justify-between items-center border-t border-gray-400 text-md h-10 px-5">
			<NewTabLink login="dimatayi" />
			<NewTabLink login="jquinodo" />
			<NewTabLink login="aledos-s" />
			<NewTabLink login="rtari-ca" />
		</div>
	)
}
