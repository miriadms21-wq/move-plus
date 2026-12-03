import { useEffect, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Bike, Footprints, Goal, Music, PersonStanding, Swords, Waves, X, type LucideIcon } from 'lucide-react'
import { INTENSITIES, INTENSITY_LABEL, type ActivityId, type Intensity } from '../data/activities'
import { useApp, type PageId } from '../state'

export function PageHeader({ title, subtitle, icon }: { title: string; subtitle?: string; icon?: ReactNode }) {
  return (
    <header className="mb-6">
      <h1 className="text-3xl sm:text-4xl font-extrabold flex items-center gap-3">
        {icon}
        {title}
      </h1>
      {subtitle && <p className="mt-1 text-tinta-suave text-lg">{subtitle}</p>}
    </header>
  )
}

export function Thermometer({ value }: { value: Intensity | null }) {
  const idx = value ? INTENSITIES.indexOf(value) : -1
  const colors = ['#A9E8D4', '#FFD87E', '#FFB5C8']
  return (
    <div className="flex items-end gap-2" role="img" aria-label={value ? `Intensidade ${INTENSITY_LABEL[value]}` : 'Intensidade não selecionada'}>
      {INTENSITIES.map((i, n) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <div
            className="w-8 rounded-full border-2 border-tinta transition-all duration-500"
            style={{ height: 20 + n * 16, background: n <= idx ? colors[n] : '#fff' }}
          />
          <span className="text-[11px] font-bold">{INTENSITY_LABEL[i]}</span>
        </div>
      ))}
    </div>
  )
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 bg-tinta/50" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="card pop w-full max-w-2xl max-h-[88vh] overflow-y-auto p-5 sm:p-7" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3 mb-3">
          <h2 className="text-2xl font-extrabold">{title}</h2>
          <button className="btn btn-ghost !p-2" onClick={onClose} aria-label="Fechar">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Notice({ children }: { children: ReactNode }) {
  return <p className="text-sm bg-amarelo/90 text-tinta border-2 border-amarelo rounded-2xl px-4 py-3 font-semibold">{children}</p>
}

export function NavButtons({ back, next, nextLabel = 'Avançar' }: { back?: PageId; next?: PageId; nextLabel?: string }) {
  const { go } = useApp()
  return (
    <div className="mt-8 flex flex-wrap justify-between gap-3">
      {back ? (
        <button className="btn btn-ghost" onClick={() => go(back)}>
          <ArrowLeft size={18} /> Voltar
        </button>
      ) : (
        <span />
      )}
      {next && (
        <button className="btn" onClick={() => go(next)}>
          {nextLabel} <ArrowRight size={18} />
        </button>
      )}
    </div>
  )
}

/** Campos de idade e peso compartilhados pela Calculadora e pelo Laboratório. */
export function AgeWeight() {
  const { age, setAge, weight, setWeight, ageGroup } = useApp()
  return (
    <div className="grid grid-cols-2 gap-3">
      <label className="block text-sm font-bold">
        Sua idade
        <input
          type="number"
          min={0}
          max={110}
          inputMode="numeric"
          value={age ?? ''}
          onChange={(e) => setAge(e.target.value === '' ? null : Math.max(0, Math.min(110, Number(e.target.value))))}
          className="mt-1 w-full rounded-xl border-2 border-tinta/30 bg-white px-3 py-2 text-lg font-semibold"
          placeholder="ex.: 30"
        />
      </label>
      <label className="block text-sm font-bold">
        Peso em kg <span className="font-normal">(opcional)</span>
        <input
          type="number"
          min={20}
          max={250}
          inputMode="decimal"
          value={weight ?? ''}
          disabled={ageGroup === 'crianca' || ageGroup === 'adolescente'}
          onChange={(e) => setWeight(e.target.value === '' ? null : Number(e.target.value))}
          className="mt-1 w-full rounded-xl border-2 border-tinta/30 bg-white px-3 py-2 text-lg font-semibold disabled:bg-tinta/5"
          placeholder={ageGroup === 'crianca' || ageGroup === 'adolescente' ? 'não necessário' : 'ex.: 65'}
        />
      </label>
    </div>
  )
}

/** Mascote oficial do Move+: o coelhinho esportivo. Uso pontual (início, mensagens e apresentação). */
export function Coelho({ size = 120, className = '' }: { size?: number; className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}mascote/coelho.png`}
      alt="Coelhinho esportivo, mascote do Move+"
      width={size}
      height={Math.round(size * 1.37)}
      className={`select-none ${className}`}
      draggable={false}
    />
  )
}

export function CoelhoSays({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-end gap-3">
      <Coelho size={64} className="shrink-0" />
      <div className="card px-4 py-3 text-sm font-semibold sm:text-base" role="note">
        <span className="sr-only">O coelhinho do Move+ diz: </span>
        {children}
      </div>
    </div>
  )
}

const ACT_ICONS: Record<ActivityId, LucideIcon> = {
  jiujitsu: Swords,
  futebol: Goal,
  pilates: PersonStanding,
  hidroginastica: Waves,
  corrida: Footprints,
  danca: Music,
  ciclismo: Bike,
}

/** Ícone minimalista da atividade (substitui os emojis). */
export function ActIcon({ id, size = 20 }: { id: ActivityId; size?: number }) {
  const I = ACT_ICONS[id]
  return <I size={size} strokeWidth={1.8} aria-hidden="true" />
}

/** Fotografia da atividade (Unsplash, licença de uso livre). */
export const activityPhoto = (id: ActivityId) => `${import.meta.env.BASE_URL}fotos/atividades/${id}.jpg`
