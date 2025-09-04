interface ProgressIndicatorProps {
  scrollProgress: number
}

export default function ProgressIndicator({ scrollProgress }: ProgressIndicatorProps) {
  return (
    <div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-300 ease-out z-50"
      style={{ width: `${scrollProgress}%` }}
    />
  )
}
