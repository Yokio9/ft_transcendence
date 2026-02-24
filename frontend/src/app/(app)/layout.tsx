import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PlayButton from "../../components/PlayButton";
import { ThemeProvider } from "../../context/ThemeContext";
import { AudioProvider } from "../../context/AudioContext";
import { SocketProvider } from "@/src/context/SocketContext";
import { Toaster } from "sonner";

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<ThemeProvider>
			<AudioProvider>
				<SocketProvider>
					<div className="flex flex-col min-h-screen mx-auto bg-white/0">
						<Header />
						<main className="flex-1 flex items-center justify-center">
							{children}
						</main>
						<Toaster position="top-center" />
						<PlayButton />
						<Footer />
					</div>
				</SocketProvider>
			</AudioProvider>
		</ThemeProvider>
	);
}
