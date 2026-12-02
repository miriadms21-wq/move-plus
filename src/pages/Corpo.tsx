import { useState } from 'react'
import { Activity as ActivityIcon } from 'lucide-react'
import { ACTIVITIES, INTENSITIES, INTENSITY_LABEL, getActivity, type ActivityId, type Intensity } from '../data/activities'
import { EnergyFlow } from '../components/EnergyFlow'
import { CoelhoSays, PageHeader } from '../components/ui'

const KJ = 4.184
const nf = (n: number, d = 1) => n.toLocaleString('pt-BR', { maximumFractionDigits: d })

export default function Corpo() {
  const [id, setId] = useState<ActivityId>('corrida')
  const [inten, setInten] = useState<Intensity>('moderada')
  const [kcal, setKcal] = useState(150)
  const act = getActivity(id)
  const entry = act.mets[inten]
  const max = 12

  return (
    <div className="min-w-0">
      <PageHeader title="Como o corpo utiliza energia?" subtitle="Um pequeno laboratório para entender energia em repouso e em movimento." icon={<ActivityIcon />} />

      <section className="card p-5">
        <h2 className="text-2xl font-semibold">Para onde vai a energia</h2>
        <p className="mb-3 font-medium text-tinta-suave">
          O corpo usa energia o tempo todo. Parte vai para funções vitais, parte para a digestão e parte para o movimento. O desenho é conceitual: as proporções mudam de pessoa para pessoa e
          de um dia para outro.
        </p>
        <EnergyFlow className="mx-auto w-full max-w-3xl" />
      </section>

      <section className="card mt-6 p-5" aria-labelledby="exp-met">
        <h2 id="exp-met" className="text-2xl font-semibold">Experimento 1: quantas vezes o repouso?</h2>
        <p className="mt-1 font-medium text-tinta-suave">
          Na ciência do esporte, o <b>MET</b> compara a energia de uma atividade com a do repouso. <b>1 MET</b> é o repouso; uma atividade de <b>6 METs</b> usa cerca de 6 vezes a energia do
          repouso no mesmo tempo. Escolha uma atividade e uma intensidade.
        </p>
        <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Atividade">
          {ACTIVITIES.map((a) => (
            <button
              key={a.id}
              role="radio"
              aria-checked={id === a.id}
              onClick={() => {
                setId(a.id)
                if (!a.mets[inten]) setInten(INTENSITIES.find((i) => a.mets[i]) ?? 'leve')
              }}
              className={`rounded-full border px-4 py-1.5 text-sm font-bold ${id === a.id ? 'border-tinta bg-tinta text-white' : 'border-tinta/25 bg-white'}`}
            >
              {a.name}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Intensidade">
          {INTENSITIES.map((i) => (
            <button
              key={i}
              role="radio"
              aria-checked={inten === i}
              disabled={!act.mets[i]}
              onClick={() => setInten(i)}
              className={`rounded-full border px-4 py-1.5 text-sm font-bold disabled:line-through disabled:opacity-40 ${inten === i ? 'border-tinta bg-amarelo' : 'border-tinta/25 bg-white'}`}
            >
              {INTENSITY_LABEL[i]}
            </button>
          ))}
        </div>

        {entry ? (
          <div className="mt-5" aria-live="polite">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm font-bold"><span>Repouso</span><span>1 MET</span></div>
                <div className="h-6 rounded-full bg-tinta/10"><div className="h-6 rounded-full bg-lilas" style={{ width: `${(1 / max) * 100}%` }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-sm font-bold"><span>{act.name} ({INTENSITY_LABEL[inten].toLowerCase()})</span><span>{nf(entry.met)} METs</span></div>
                <div className="h-6 rounded-full bg-tinta/10">
                  <div className="h-6 rounded-full bg-menta transition-all duration-500" style={{ width: `${Math.min(100, (entry.met / max) * 100)}%` }} data-testid="met-bar" />
                </div>
              </div>
            </div>
            <p className="mt-3 text-lg font-extrabold" data-testid="met-ratio">≈ {nf(entry.met)} vezes a energia do repouso</p>
            <p className="text-xs font-semibold text-tinta-suave">Referência: {entry.label} · Compêndio de Atividades Físicas 2024, código {entry.code}. Valor médio para adultos.</p>
          </div>
        ) : (
          <p className="mt-4 rounded-2xl bg-amarelo/60 p-3 text-sm font-semibold">O Compêndio não tem esse valor para esta atividade e intensidade; o Move+ não inventa um número.</p>
        )}
      </section>

      <section className="card mt-6 p-5" aria-labelledby="exp-kj">
        <h2 id="exp-kj" className="text-2xl font-semibold">Experimento 2: quilocaloria e quilojoule</h2>
        <p className="mt-1 font-medium text-tinta-suave">Energia pode ser medida em unidades diferentes. Nos rótulos aparecem kcal e, às vezes, kJ. A relação é <b>1 kcal = 4,184 kJ</b>.</p>
        <label className="mt-3 block max-w-xs text-sm font-bold">
          Energia em kcal
          <input
            type="number"
            min={0}
            max={5000}
            value={kcal}
            onChange={(e) => setKcal(Math.max(0, Math.min(5000, Number(e.target.value) || 0)))}
            className="mt-1 w-full rounded-xl border-2 border-tinta/25 bg-white px-3 py-2 text-lg font-semibold"
          />
        </label>
        <p className="mt-3 text-2xl font-semibold" data-testid="kj-result">
          {nf(kcal, 0)} kcal ≈ {nf(kcal * KJ, 0)} kJ
        </p>
        <p className="text-sm font-semibold text-tinta-suave">Conta: {nf(kcal, 0)} × 4,184 = {nf(kcal * KJ, 0)}. (Matemática: multiplicação por um fator de conversão.)</p>
      </section>

      <div className="mt-8 max-w-2xl">
        <CoelhoSays>Repare: o repouso também gasta energia! É por isso que o corpo precisa dela o dia todo.</CoelhoSays>
      </div>
    </div>
  )
}
