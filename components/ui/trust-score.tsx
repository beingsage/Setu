export function TrustScore({ score = 0, size = "md", showLabel = true }: any) {
  const color = score >= 70 ? "text-emerald-400" : score >= 50 ? "text-amber-400" : "text-red-400"
  return (
    <div className="flex items-center gap-2">
      <div className={`${color} font-bold`}>{score}</div>
      {showLabel && <div className="text-xs text-slate-300">trust</div>}
    </div>
  )
}
