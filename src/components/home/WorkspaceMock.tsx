const bars = [34, 52, 41, 68, 58, 79, 66, 88, 74, 95, 82, 70];

const layers = [
  { label: "Price series", active: true },
  { label: "Volume", active: false },
  { label: "Notes / labels", active: false },
  { label: "Backtest journal", active: false },
];

export function WorkspaceMock() {
  return (
    <div className="panel relative overflow-hidden p-3 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between px-2 pb-3">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
        </div>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mist-400">
          layout · session-04
        </span>
        <span className="font-mono text-[0.65rem] text-signal">● live</span>
      </div>

      <div className="grid grid-cols-[7.5rem_1fr] gap-3">
        <aside className="space-y-1.5">
          {layers.map((layer) => (
            <div
              key={layer.label}
              className={
                "rounded-md border px-2.5 py-2 font-mono text-[0.62rem] tracking-wide " +
                (layer.active
                  ? "border-signal/40 bg-signal/10 text-signal"
                  : "border-hair bg-ink-850/60 text-mist-400")
              }
            >
              {layer.label}
            </div>
          ))}
        </aside>

        <div className="relative overflow-hidden rounded-lg border border-hair bg-ink-850/70 p-4">
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-mist-400">
              dataset · normalized
            </span>
            <span className="font-mono text-[0.7rem] text-mist-200">241 samples</span>
          </div>

          <div className="mt-4 flex h-40 items-end gap-1.5">
            {bars.map((height, index) => (
              <div
                key={index}
                className={
                  "flex-1 origin-bottom rounded-t-[3px] animate-fade-up " +
                  (index % 3 === 0 ? "bg-ember/80" : "bg-signal/70")
                }
                style={{
                  height: `${height}%`,
                  animationDelay: `${index * 45}ms`,
                }}
              />
            ))}
          </div>

          <div className="mt-3 flex justify-between font-mono text-[0.58rem] text-mist-400">
            <span>t-11</span>
            <span>t-06</span>
            <span>t-01</span>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 px-1 pb-1">
        {[
          ["layouts", "3 / 5"],
          ["imports", "42"],
          ["templates", "18"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-hair bg-ink-850/50 px-3 py-2">
            <p className="mono-label !text-[0.58rem]">{label}</p>
            <p className="font-mono text-sm text-mist-100">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
