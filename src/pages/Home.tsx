import { ArrowRight } from 'lucide-react'
import { Coelho, CoelhoSays } from '../components/ui'
import { useApp, type PageId } from '../state'

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

const AREAS: {
  id: string
  label: string
  title: string
  text: string
  button: string
  go: PageId
  color: string
  photo: string
  alt: string
}[] = [
  {
    id: 'movimento',
    label: 'Movimento',
    title: 'Descubra seu esporte.',
    text: 'Conheça atividades físicas, descubra seus benefícios e encontre modalidades que combinam com seu perfil.',
    button: 'Explorar movimento',
    go: 'perfil',
    color: 'var(--color-menta)',
    photo: 'fotos/movimento.jpg',
    alt: 'Tênis de corrida subindo uma escada',
  },
  {
    id: 'alimentacao',
    label: 'Alimentação',
    title: 'Como andam suas escolhas alimentares?',
    text: 'Conheça alimentos, consulte informações energéticas, explore ingredientes e descubra diferentes propostas de alimentação.',
    button: 'Explorar alimentação',
    go: 'comparador',
    color: 'var(--color-lilas)',
    photo: 'fotos/alimentacao.jpg',
    alt: 'Mesa com prato colorido de legumes, ovos e folhas',
  },
  {
    id: 'integracao',
    label: 'Integração',
    title: 'Tudo está conectado.',
    text: 'Entenda como alimentação e movimento participam do funcionamento do nosso organismo.',
    button: 'Descobrir a conexão',
    go: 'integracao',
    color: 'var(--color-amarelo)',
    photo: 'fotos/integracao.jpg',
    alt: 'Pessoa se exercitando em um tapete, em ambiente iluminado',
  },
]

export default function Home() {
  const { go } = useApp()
  return (
    <div>
      {/* Abertura */}
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-tinta-suave">
            Educação Física · Ciências · Matemática
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-6xl">
            Seu corpo em movimento. <span style={{ color: 'var(--color-azulm)' }}>Suas escolhas em equilíbrio.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg font-medium text-tinta-suave">
            Descubra atividades físicas, explore a alimentação e entenda como pequenas escolhas fazem parte de uma vida mais saudável.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button className="btn" onClick={() => document.getElementById('areas')?.scrollIntoView({ behavior: 'smooth' })}>
              Conhecer as três áreas <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="relative">
          <img
            src={asset('fotos/hero-yoga.jpg')}
            alt="Pessoa praticando yoga à beira-mar ao entardecer"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl lg:aspect-[4/4]"
          />
          <Coelho size={110} className="absolute -bottom-6 -left-2 drop-shadow-xl sm:-left-6 sm:w-[130px]" />
        </div>
      </section>

      {/* Três caminhos */}
      <section id="areas" className="mt-16 grid gap-5 md:grid-cols-3" aria-label="Áreas do Move+">
        {AREAS.map((a) => (
          <article key={a.id} className="card flex flex-col overflow-hidden">
            <img src={asset(a.photo)} alt={a.alt} loading="lazy" className="h-44 w-full object-cover" />
            <div className="flex flex-1 flex-col p-5" style={{ borderTop: `6px solid ${a.color}` }}>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-tinta-suave">{a.label}</p>
              <h2 className="mt-1 text-2xl font-semibold leading-tight">{a.title}</h2>
              <p className="mt-2 flex-1 font-medium text-tinta-suave">{a.text}</p>
              <button className="btn mt-5 self-start" style={{ background: a.color, color: 'var(--color-tinta)' }} onClick={() => go(a.go)}>
                {a.button} <ArrowRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </section>

      <div className="mt-12 max-w-2xl">
        <CoelhoSays>Oi! Eu sou o mascote do Move+. Vamos descobrir como o corpo usa energia e conhecer atividades físicas e escolhas do dia a dia?</CoelhoSays>
      </div>

      <section className="mt-12 grid gap-4 sm:grid-cols-3" aria-label="Como funciona">
        {[
          { t: '1. Conte sobre você', d: 'Responda 6 perguntinhas rápidas. Sem nome, sem e-mail, sem cadastro.', c: 'var(--color-amarelo)' },
          { t: '2. Receba sugestões', d: 'O Move+ indica até 3 atividades e mostra os critérios usados.', c: 'var(--color-rosa)' },
          { t: '3. Explore e aprenda', d: 'Calcule, compare, descubra curiosidades e teste seu conhecimento no quiz.', c: 'var(--color-lilas)' },
        ].map((s) => (
          <div key={s.t} className="card p-5" style={{ borderTop: `6px solid ${s.c}` }}>
            <h2 className="text-xl font-semibold">{s.t}</h2>
            <p className="mt-1 font-medium text-tinta-suave">{s.d}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
