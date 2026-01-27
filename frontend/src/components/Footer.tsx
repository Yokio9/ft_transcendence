import NewPageLink from "./NewPageLink"

export default function Footer() {
	return (
		<div className="flex justify-between items-center border-t border-gray-400 text-md h-10 px-5">
			<NewPageLink login="dimatayi" />
			<NewPageLink login="jquinodo" />
			<NewPageLink login="aledos-s" />
			<NewPageLink login="rtari-ca" />
		</div>
	)
}
