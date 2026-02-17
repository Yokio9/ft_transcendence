import VideoBackground from "@/src/components/VideoBackground";

export default function LoginLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-screen flex items-center justify-center">
			<VideoBackground src="/themes/home/videos/background.mp4" />
			{children}
		</div>
	)
}