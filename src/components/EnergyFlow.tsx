/** Diagrama conceitual (sem valores): de onde vem e para onde vai a energia. */
export function EnergyFlow({ className = '' }: { className?: string }) {
  const box = (x: number, y: number, w: number, h: number, fill: string, title: string, lines: string[]) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={16} fill={fill} stroke="#1f2b4d" strokeWidth={1.5} />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontWeight={800} fontSize={14} fill="#1f2b4d">
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + w / 2} y={y + 44 + i * 16} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#1f2b4d">
          {l}
        </text>
      ))}
    </g>
  )
  const arrow = (d: string) => <path d={d} fill="none" stroke="#1f2b4d" strokeWidth={2} markerEnd="url(#seta)" />
  return (
    <svg viewBox="0 0 680 300" className={className} role="img" aria-label="Diagrama: os alimentos fornecem energia e nutrientes; o corpo usa essa energia em funções vitais, na digestão e no movimento.">
      <defs>
        <marker id="seta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#1f2b4d" />
        </marker>
      </defs>
      {box(10, 100, 150, 100, '#cdbdf2', 'Alimentos', ['fornecem energia', 'e nutrientes'])}
      {box(230, 100, 170, 100, '#f8d77c', 'Energia (kcal)', ['a “moeda” de energia', 'que o corpo usa'])}
      {arrow('M160 150 H228')}
      {box(480, 10, 190, 80, '#e7e2f7', 'Funções do corpo', ['respirar, circular o sangue,', 'pensar (mesmo em repouso)'])}
      {box(480, 110, 190, 80, '#e7e2f7', 'Digestão', ['absorver os nutrientes', 'dos alimentos'])}
      {box(480, 210, 190, 80, '#a6e3cb', 'Movimento', ['atividades físicas', 'e o dia a dia'])}
      {arrow('M400 135 C440 135 440 50 478 50')}
      {arrow('M400 150 H478')}
      {arrow('M400 165 C440 165 440 250 478 250')}
    </svg>
  )
}
