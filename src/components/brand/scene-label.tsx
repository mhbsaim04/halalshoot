export function SceneLabel({
  number,
  children,
  sceneWord = "Scene",
}: {
  number: string
  children: string
  sceneWord?: string
}) {
  return (
    <div
      aria-hidden="true"
      className="mb-6 flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-brand-lime/75 uppercase"
    >
      <span>
        {sceneWord} {number}
      </span>
      <span className="h-px w-8 bg-brand-lime/40" />
      <span>{children}</span>
    </div>
  )
}
