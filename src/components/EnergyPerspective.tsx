import { useState } from 'react'
import { ACTIVITIES, INTENSITIES, INTENSITY_LABEL } from '../data/activities'
import { useApp } from '../state'
import { CoelhoSays } from './ui'

const REF_WEIGHT = 70

/**
 * ENERGIA EM PERSPECTIVA — seção exclusivamente educativa.
 * Compara ordens de grandeza de energia (alimento x gasto em atividades) para adultos.
 * Não é meta, conta a pagar nem recomendação de exercício; para menores de 18 anos não mostra equivalências.
 */
export function EnergyPerspective({ foodName, kcal }: { foodName: string; kcal: number }) {
  const { ageGroup } = useApp()
  const [chosen, setChosen] = useState<'menor' | 'adulto' | ''>('')
  const [weight, setWeight] = useState<number | null>(null)

  const profile = chosen || (ageGroup === 'crianca' || ageGroup === 'adolescente' ? 'menor' : ageGroup ? 'adulto' : '')
  const w = weight && weight >= 20 && weight <= 250 ? weight : REF_WEIGHT

  return (
    <section className="card p-5" aria-labelledby="perspectiva">
      <h2 id="perspectiva" className="text-2xl font-semibold">Energia em perspectiva</h2>
      <p className="mt-1 font-medium text-tinta-suave">
        {foodName}: referência de <b>{Math.round(kcal)} kcal</b>. A energia que o corpo gasta em uma atividade muda com a modalidade, a intensidade, a duração e as características
        de cada pessoa. Aqui o objetivo é só entender a ordem de grandeza da energia.
      </p>

      <label className="mt-4 block max-w-xs text-sm font-bold">
        Sua faixa etária
        <select
          value={profile}
          onChange={(e) => setChosen(e.target.value as 'menor' | 'adulto' | '')}
          className="mt-1 w-full rounded-xl border-2 border-tinta/30 bg-white px-3 py-2 text-base font-semibold"
        >
          <option value="">Selecione…</option>
          <option value="menor">Tenho menos de 18 anos</option>
          <option value="adulto">Tenho 18 anos ou mais</option>
        </select>
      </label>

      {profile === '' && <p className="mt-3 text-sm font-semibold text-tinta-suave">Escolha a faixa etária para ver o conteúdo adequado.</p>}

      {profile === 'menor' && (
        <div className="mt-4 rounded-2xl bg-lilas/40 p-4 font-semibold">
          <p>
            Para menores de 18 anos o Move+ <b>não</b> mostra equivalências entre alimentos e exercícios, nem metas individuais. Não existe um método seguro para estimar o gasto de
            energia de cada criança ou adolescente com essa precisão.
          </p>
          <p className="mt-2 text-sm text-tinta-suave">
            O que vale entender: alimentos fornecem energia e nutrientes para crescer, aprender e brincar; e a atividade física, como brincadeiras, esportes e deslocamentos, tem
            benefícios próprios para o corpo e a mente. Explore a Biblioteca de atividades para conhecer as modalidades.
          </p>
        </div>
      )}

      {profile === 'adulto' && (
        <div className="mt-4">
          <label className="block max-w-xs text-sm font-bold">
            Peso em kg <span className="font-normal">(opcional; sem peso usamos {REF_WEIGHT} kg como referência)</span>
            <input
              type="number"
              min={20}
              max={250}
              value={weight ?? ''}
              onChange={(e) => setWeight(e.target.value === '' ? null : Number(e.target.value))}
              className="mt-1 w-full rounded-xl border-2 border-tinta/30 bg-white px-3 py-2 text-base font-semibold"
              placeholder={`ex.: ${REF_WEIGHT}`}
            />
          </label>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ACTIVITIES.map((a) => {
              const int = INTENSITIES.find((i) => i === 'moderada' && a.mets[i]) ?? INTENSITIES.find((i) => a.mets[i])
              const met = int ? a.mets[int] : undefined
              if (!int || !met) return null
              const minutes = kcal / ((met.met * 3.5 * w) / 200)
              return (
                <div key={a.id} className="rounded-2xl border border-tinta/10 p-3" style={{ background: a.color + '55' }}>
                  <p className="font-extrabold">{a.name}</p>
                  <p className="text-xs font-semibold text-tinta-suave">
                    Intensidade {INTENSITY_LABEL[int].toLowerCase()} · MET {met.met.toLocaleString('pt-BR')}
                  </p>
                  <p className="mt-1 text-lg font-extrabold">≈ {Math.max(1, Math.round(minutes))} min</p>
                </div>
              )
            })}
          </div>

          <p className="mt-3 text-sm font-semibold text-tinta-suave">
            Leitura: a energia desta quantidade é da mesma ordem que a energia usada, por um adulto de {w} kg, no tempo indicado de cada atividade (cálculo MET × 3,5 × peso ÷ 200 × minutos,
            Compêndio 2024). É uma comparação de números, não uma meta nem uma conta a ser paga: o corpo não funciona como uma troca direta e os alimentos também fornecem nutrientes.
          </p>
        </div>
      )}

      <div className="mt-5">
        <CoelhoSays>Comer e se movimentar são coisas diferentes, mas que caminham juntas no funcionamento do corpo.</CoelhoSays>
      </div>
    </section>
  )
}
