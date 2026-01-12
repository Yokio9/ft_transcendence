//import Image from "next/image";
import Button from "../components/Button";

export default function App() {
	return (
		<div>
			<div className="flex flex-col min-h-full items-center justify-center gap-y-10">
				<Button link="/ligne" text="Joue en ligne"/>
				<Button link="/local" text="Joue en local"/>
				<Button link="/ai" text="Joue contre une IA"/>
			</div>
		</div>
	);
}
