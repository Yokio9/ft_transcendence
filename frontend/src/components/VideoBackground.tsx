type VideoBackgroundProps = {
  src: string
  className?: string
}

export default function VideoBackground({ src, className }: VideoBackgroundProps) {
  return (
    <video
			crossOrigin="anonymous"
      autoPlay
      muted
      loop
      playsInline
      className={`fixed inset-0 w-full h-full object-cover -z-10 ${className ?? ""}`}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}
