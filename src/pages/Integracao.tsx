import { useState } from 'react'
import { ArrowRight, Calculator, FlaskConical, Scale, Sigma } from 'lucide-react'
import { EnergyFlow } from '../components/EnergyFlow'
import { Coelho, PageHeader } from '../components/ui'
import { useApp } from '../state'

const IDEAS = [
  { id: 'a', title: 'A alimentação fornece energia e nutrientes', text: 'Os alimentos trazem a energia (medida em quilocalorias) e os nutrientes que o corpo usa para crescer, se reparar e funcionar.', color: 'var(--color-lilas)' },
  { id: 'b', title: 'O organismo usa energia para suas funções', text: 'Respirar, bombear o sangue, pensar e digerir gastam energia o tempo todo, inclusive em repouso e durante o sono.', color: 'var(--color-amarelo)' },
  { id: 'c', title: 'A atividade física participa do funcionamento do corpo', text: 'Ao se movimentar, o corpo usa mais energia do que em repouso e trabalha músculos, coração e pulmões. Os benefícios vão além da energia gasta.', color: 'var(--color-menta)' },
  { id: 'd', title: 'Componentes diferentes, ligados ao bem-estar', text: 'Comer e se movimentar são coisas diferentes, não uma troca direta. Juntas, com sono e rotina, fazem parte do bem-estar.', color: 'var(--color-rosa)' },
]

const SUBJECTS = [
  { icon: <FlaskConical size={20} />, name: 'Ciências', text: 'Energia, nutrientes e funcionamento do organismo.' },
  { icon: <Sigma size={20} />, name: 'Matemática', text: 'Proporção, regra de três, conversão de unidades e gráficos.' },
  { icon: <Scale size={20} />, name: 'Educação Física', text: 'Atividades, intensidades e cuidados com o corpo.' },
]

export default function Integracao() {
  const { go } = useApp()
  const [sel, setSel] = useState('a')
  const idea = IDEAS.find((i) => i.id === sel)!

  return (
    <div className="min-w-0">
      <PageHeader title="O corpo em equilíbrio" subtitle="Alimentação e movimento: componentes diferentes que se relacionam com o funcionamento do organismo." />

      <section className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
        <div className="card p-5">
          <EnergyFlow className="mx-auto w-full max-w-3xl" />
        </div>
        <Coelho size={150} className="mx-auto hidden lg:block" />
      </section>

      <section className="mt-8" aria-labelledby="ideias">
        <h2 id="ideias" className="text-2xl font-semibold">Quatro ideias para guardar</h2>
        <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Ideias">
          {IDEAS.map((i, n) => (
            <button
              key={i.id}
              role="tab"
              aria-selected={sel === i.id}
              onClick={() => setSel(i.id)}
              className={`rounded-full border px-4 py-1.5 text-sm font-bold ${sel === i.id ? 'border-tinta bg-tinta text-white' : 'border-tinta/25 bg-white'}`}
            >
              {n + 1}. {i.title.split(' ').slice(0, 3).join(' ')}…
            </button>
          ))}
        </div>
        <article className="card mt-3 p-6" role="tabpanel" style={{ borderLeft: `10px solid ${idea.color}` }} aria-live="polite">
          <h3 className="text-2xl font-semibold">{idea.title}</h3>
          <p className="mt-2 text-lg font-medium text-tinta-suave">{idea.text}</p>
        </article>
      </section>

      <section className="mt-8" aria-labelledby="exps">
        <h2 id="exps" className="text-2xl font-semibold">Pequenos experimentos</h2>
        <div className="mt-3 grid gap-4 md:grid-cols-3">
          {[
            { t: 'Quantas vezes o repouso?', d: 'Compare a energia de atividades com a do repouso usando o MET.', go: 'corpo' as const },
            { t: 'Quilocaloria e quilojoule', d: 'Converta unidades de energia e veja a conta passo a passo.', go: 'corpo' as const },
            { t: 'Consulte um alimento', d: 'Informe porções, compare valores e veja a energia em perspectiva.', go: 'comparador' as const },
          ].map((e) => (
            <div key={e.t} className="card flex flex-col p-5">
              <h3 className="text-xl font-semibold">{e.t}</h3>
              <p className="mt-1 flex-1 font-medium text-tinta-suave">{e.d}</p>
              <button className="btn btn-amarelo mt-4 self-start" onClick={() => go(e.go)}>
                Experimentar <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="disc">
        <h2 id="disc" className="flex items-center gap-2 text-2xl font-semibold">
          <Calculator size={22} /> Três áreas do conhecimento
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {SUBJECTS.map((s) => (
            <div key={s.name} className="card p-5">
              <p className="flex items-center gap-2 text-lg font-extrabold">{s.icon} {s.name}</p>
              <p className="mt-1 font-medium text-tinta-suave">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
