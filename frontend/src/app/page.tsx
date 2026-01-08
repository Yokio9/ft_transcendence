//import Image from "next/image";
import Card from "../components/cards";

export default function Home() {
	return (
		<div className="flex flex-col h-screen items-center justify-center gap-y-10">
			<Card text="Joue en ligne"/>
			<Card text="Joue en local"/>
			<Card text="Joue contre une IA"/>
		</div>
	);
}
