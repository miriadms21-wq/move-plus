import { useMemo, useState, type FormEvent } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Candy, Cookie, CupSoda, Pencil, Plus, Popcorn, Trash2, UtensilsCrossed, type LucideIcon } from 'lucide-react'
import { CATEGORIES, FREQUENCIES, UNITS, type Food, type FoodCategory, type Unit } from '../data/foods'
import { kcalFor, shrinkImage, useFoods, type FoodDraft } from '../lib/foods'
import { EnergyPerspective } from '../components/EnergyPerspective'
import { Modal, PageHeader } from '../components/ui'

const ICONS: Record<FoodCategory, LucideIcon> = { bebidas: CupSoda, doces: Candy, salgadinhos: Popcorn, biscoitos: Cookie, refeicoes: UtensilsCrossed }
const catOf = (id: FoodCategory) => CATEGORIES.find((c) => c.id === id)!
const fmt = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 0 })
const fmt1 = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
const input = 'mt-1 w-full rounded-xl border-2 border-tinta/25 bg-white px-3 py-2 text-base font-semibold'

type Qty = { mode: 'porcoes' | 'quantidade'; qty: number }
const defaultQty: Qty = { mode: 'porcoes', qty: 1 }

function Thumb({ food, size = 'h-28' }: { food: Food; size?: string }) {
  const c = catOf(food.category)
  const Icon = ICONS[food.category]
  if (food.photo) return <img src={food.photo} alt={food.name} className={`${size} w-full object-cover`} />
  return (
    <div className={`${size} grid w-full place-items-center`} style={{ background: c.color + '88' }} role="img" aria-label={`Ilustração da categoria ${c.label}`}>
      <Icon size={44} strokeWidth={1.6} />
    </div>
  )
}

function FoodForm({ initial, onSave, onClose, original, onRestore }: { initial?: Food; onSave: (d: FoodDraft) => void; onClose: () => void; original?: boolean; onRestore?: () => void }) {
  const [name, setName] = useState(initial?.name ?? '')
  const [category, setCategory] = useState<FoodCategory>(initial?.category ?? 'salgadinhos')
  const [brand, setBrand] = useState(initial?.brand ?? '')
  const [amount, setAmount] = useState(initial ? String(initial.portionAmount) : '')
  const [unit, setUnit] = useState<Unit>(initial?.portionUnit ?? 'g')
  const [kcal, setKcal] = useState(initial ? String(initial.kcal) : '')
  const [source, setSource] = useState(initial?.source ?? '')
  const [photo, setPhoto] = useState<string | undefined>(initial?.photo)
  const [err, setErr] = useState<string | null>(null)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const a = Number(amount.replace(',', '.'))
    const k = Number(kcal.replace(',', '.'))
    if (name.trim().length < 2) return setErr('Informe o nome do alimento (mínimo 2 letras).')
    if (!Number.isFinite(a) || a <= 0 || a > 5000) return setErr('A quantidade da porção deve ser um número maior que 0 (até 5000).')
    if (!Number.isFinite(k) || k < 0 || k > 5000) return setErr('O valor energético deve ser um número entre 0 e 5000 kcal.')
    if (source.trim().length < 3) return setErr('Informe a fonte da informação (ex.: rótulo do produto, tabela TACO).')
    onSave({
      name: name.trim(),
      category,
      brand: brand.trim() || undefined,
      portionAmount: a,
      portionUnit: unit,
      portionLabel: `${fmt1(a)} ${unit}`,
      kcal: k,
      source: source.trim(),
      photo,
    })
  }

  return (
    <Modal title={initial ? (original ? 'Editar referência' : 'Editar alimento') : 'Cadastrar alimento'} onClose={onClose}>
      <form onSubmit={submit} className="space-y-3" noValidate>
        <label className="block text-sm font-bold">
          Nome
          <input className={input} value={name} onChange={(e) => setName(e.target.value)} maxLength={60} required />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-bold">
            Categoria
            <select className={input} value={category} onChange={(e) => setCategory(e.target.value as FoodCategory)}>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-bold">
            Marca <span className="font-normal">(opcional)</span>
            <input className={input} value={brand} onChange={(e) => setBrand(e.target.value)} maxLength={40} />
          </label>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <label className="col-span-1 block text-sm font-bold">
            Porção
            <input className={input} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="ex.: 30" />
          </label>
          <label className="col-span-1 block text-sm font-bold">
            Unidade
            <select className={input} value={unit} onChange={(e) => setUnit(e.target.value as Unit)}>
              {UNITS.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </label>
          <label className="col-span-1 block text-sm font-bold">
            kcal na porção
            <input className={input} inputMode="decimal" value={kcal} onChange={(e) => setKcal(e.target.value)} placeholder="ex.: 150" />
          </label>
        </div>
        <label className="block text-sm font-bold">
          Fonte da informação
          <input className={input} value={source} onChange={(e) => setSource(e.target.value)} maxLength={120} placeholder="ex.: rótulo do produto, pesquisa do grupo" />
        </label>
        {!original && (
          <div className="text-sm font-bold">
            Fotografia <span className="font-normal">(opcional)</span>
            <div className="mt-1 flex items-center gap-3">
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const f = e.target.files?.[0]
                  if (!f) return
                  try {
                    setPhoto(await shrinkImage(f))
                  } catch {
                    setErr('Não foi possível ler essa imagem.')
                  }
                }}
                aria-label="Escolher fotografia"
              />
              {photo && (
                <button type="button" className="btn btn-ghost !px-3 !py-1.5 text-sm" onClick={() => setPhoto(undefined)}>
                  Remover foto
                </button>
              )}
            </div>
            {photo && <img src={photo} alt="Prévia" className="mt-2 h-20 rounded-xl object-cover" />}
          </div>
        )}
        {err && (
          <p role="alert" className="rounded-xl bg-rosa/30 px-3 py-2 text-sm font-bold">
            {err}
          </p>
        )}
        <div className="flex gap-3">
          <button type="submit" className="btn">Salvar</button>
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
          {onRestore && (
            <button type="button" className="btn btn-ghost ml-auto" onClick={onRestore}>Voltar ao valor original</button>
          )}
        </div>
      </form>
    </Modal>
  )
}

export default function Comparador() {
  const { foods, addFood, updateFood, deleteFood, restoreOriginal, isEdited, saveError } = useFoods()
  const [cat, setCat] = useState<FoodCategory | 'todas'>('todas')
  const [activeId, setActiveId] = useState<string>('coca-cola')
  const [picked, setPicked] = useState<string[]>([])
  const [qtys, setQtys] = useState<Record<string, Qty>>({})
  const [freq, setFreq] = useState<string>('sem3')
  const [customFreq, setCustomFreq] = useState(2)
  const [form, setForm] = useState<{ edit?: Food } | null>(null)
  const [confirmDel, setConfirmDel] = useState<Food | null>(null)

  const shown = useMemo(() => foods.filter((f) => cat === 'todas' || f.category === cat), [foods, cat])
  const active = foods.find((f) => f.id === activeId) ?? foods[0]
  const q = (id: string) => qtys[id] ?? defaultQty
  const setQ = (id: string, patch: Partial<Qty>) => setQtys((s) => ({ ...s, [id]: { ...q(id), ...patch } }))
  const total = (f: Food) => kcalFor(f, q(f.id).mode, q(f.id).qty)
  const compared = picked.map((id) => foods.find((f) => f.id === id)).filter(Boolean) as Food[]
  const perWeek = freq === 'custom' ? Math.max(0, customFreq) : FREQUENCIES.find((x) => x.id === freq)!.perWeek

  const togglePick = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const qtyField = (f: Food) => {
    const cur = q(f.id)
    const unit = f.portionUnit
    return (
      <div className="grid grid-cols-2 gap-2">
        <label className="block text-xs font-bold">
          Medir em
          <select className={input} value={cur.mode} onChange={(e) => setQ(f.id, { mode: e.target.value as Qty['mode'], qty: e.target.value === 'porcoes' ? 1 : f.portionAmount })}>
            <option value="porcoes">porções ({f.portionLabel})</option>
            <option value="quantidade">quantidade em {unit}</option>
          </select>
        </label>
        <label className="block text-xs font-bold">
          {cur.mode === 'porcoes' ? 'Nº de porções' : `Quantidade (${unit})`}
          <input
            type="number"
            min={0}
            step={cur.mode === 'porcoes' ? 0.5 : 1}
            className={input}
            value={Number.isFinite(cur.qty) ? cur.qty : ''}
            onChange={(e) => setQ(f.id, { qty: e.target.value === '' ? 0 : Math.max(0, Math.min(1000, Number(e.target.value))) })}
            aria-label={`Quantidade de ${f.name}`}
          />
        </label>
      </div>
    )
  }

  return (
    <div className="min-w-0">
      <PageHeader title="Comparador de calorias" subtitle="Consulte alimentos, informe porções e compare valores de energia. São referências educativas aproximadas." />

      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Categorias">
        {[{ id: 'todas', label: 'Todos' }, ...CATEGORIES].map((c) => (
          <button
            key={c.id}
            aria-pressed={cat === c.id}
            onClick={() => setCat(c.id as FoodCategory | 'todas')}
            className={`rounded-full border px-4 py-1.5 text-sm font-bold ${cat === c.id ? 'border-tinta bg-tinta text-white' : 'border-tinta/25 bg-white'}`}
          >
            {c.label}
          </button>
        ))}
        <button className="btn btn-lilas ml-auto !py-2 text-sm" onClick={() => setForm({})}>
          <Plus size={16} /> Cadastrar alimento
        </button>
      </div>

      {saveError && (
        <p role="alert" className="mb-3 rounded-xl bg-amarelo px-3 py-2 text-sm font-bold">
          {saveError}
        </p>
      )}

      <section aria-label="Biblioteca de alimentos" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((f) => {
          const c = catOf(f.category)
          return (
            <article key={f.id} className={`card flex min-w-0 flex-col overflow-hidden ${activeId === f.id ? 'ring-2 ring-tinta' : ''}`}>
              <Thumb food={f} />
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-tinta-suave">{c.label}</p>
                <h3 className="text-lg font-semibold leading-tight">
                  {f.name}
                  {f.brand && <span className="text-sm font-medium text-tinta-suave"> · {f.brand}</span>}
                </h3>
                <p className="mt-1 text-sm font-semibold text-tinta-suave">Porção: {f.portionLabel}</p>
                <p className="text-2xl font-extrabold">≈ {fmt(f.kcal)} kcal</p>
                <p className="mt-1 text-xs font-medium text-tinta-suave">Fonte: {f.source}{isEdited(f.id) ? ' (valor ajustado)' : ''}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button className="btn !px-4 !py-1.5 text-sm" onClick={() => setActiveId(f.id)} aria-pressed={activeId === f.id}>
                    Consultar
                  </button>
                  <label className="flex items-center gap-1.5 text-sm font-bold">
                    <input type="checkbox" checked={picked.includes(f.id)} onChange={() => togglePick(f.id)} className="size-4 accent-tinta" />
                    Comparar
                  </label>
                  <span className="ml-auto flex gap-1">
                    <button className="btn btn-ghost !p-2" aria-label={`Editar ${f.name}`} onClick={() => setForm({ edit: f })}>
                      <Pencil size={14} />
                    </button>
                    {f.custom && (
                      <button className="btn btn-ghost !p-2" aria-label={`Excluir ${f.name}`} onClick={() => setConfirmDel(f)}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </span>
                </div>
              </div>
            </article>
          )
        })}
        {shown.length === 0 && <p className="font-semibold text-tinta-suave">Nenhum alimento nesta categoria ainda. Use “Cadastrar alimento” para incluir.</p>}
      </section>

      {/* Consulta personalizada */}
      {active && (
        <section className="card mt-8 p-5" aria-labelledby="consulta" aria-live="polite">
          <h2 id="consulta" className="text-2xl font-semibold">Consulta: {active.name}</h2>
          <p className="text-sm font-semibold text-tinta-suave">Porção de referência: {active.portionLabel} · {fmt(active.kcal)} kcal</p>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <div>{qtyField(active)}</div>
            <div className="rounded-2xl bg-lilas/40 p-4 text-center">
              <p className="text-4xl font-semibold" data-testid="consulta-total">≈ {fmt(total(active))} kcal</p>
              <p className="text-sm font-bold">total energético estimado</p>
            </div>
          </div>
          <p className="mt-3 text-sm font-semibold text-tinta-suave">
            Cálculo proporcional: {fmt(active.kcal)} kcal ×{' '}
            {q(active.id).mode === 'porcoes' ? `${fmt1(q(active.id).qty)} porção(ões)` : `(${fmt1(q(active.id).qty)} ${active.portionUnit} ÷ ${fmt1(active.portionAmount)} ${active.portionUnit})`}. É uma estimativa baseada na
            referência cadastrada; produtos e marcas diferentes têm valores diferentes.
          </p>

          <h3 className="mt-6 text-xl font-semibold">Consumo ao longo do tempo</h3>
          <div className="mt-2 grid items-end gap-3 sm:grid-cols-2">
            <label className="block text-sm font-bold">
              Frequência de consumo
              <select className={input} value={freq} onChange={(e) => setFreq(e.target.value)}>
                {FREQUENCIES.map((x) => (
                  <option key={x.id} value={x.id}>{x.label}</option>
                ))}
              </select>
            </label>
            {freq === 'custom' && (
              <label className="block text-sm font-bold">
                Vezes por semana
                <input type="number" min={0} max={70} step={0.5} className={input} value={customFreq} onChange={(e) => setCustomFreq(Math.max(0, Math.min(70, Number(e.target.value))))} />
              </label>
            )}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3 text-center">
            {[
              ['Por semana', perWeek],
              ['Por mês (30 dias)', (perWeek * 30) / 7],
              ['Por ano (365 dias)', (perWeek * 365) / 7],
            ].map(([label, times]) => (
              <div key={label as string} className="min-w-0 rounded-2xl border border-tinta/10 bg-creme p-3">
                <p className="text-xs font-bold uppercase text-tinta-suave">{label}</p>
                <p className="text-lg font-extrabold sm:text-2xl" data-testid="freq-valor">{fmt(total(active) * (times as number))} kcal</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs font-semibold text-tinta-suave">
            Projeção matemática: energia da quantidade informada × número de vezes. Serve para entender valores e hábitos de consumo, não para restringir alimentos.
          </p>
        </section>
      )}

      {/* Comparação */}
      <section className="card mt-8 p-5" aria-labelledby="comparacao">
        <h2 id="comparacao" className="text-2xl font-semibold">Comparação entre alimentos</h2>
        {compared.length < 2 ? (
          <p className="mt-1 font-semibold text-tinta-suave">Marque “Comparar” em dois ou mais cartões para ver a tabela e o gráfico.</p>
        ) : (
          <>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="text-xs uppercase text-tinta-suave">
                    <th className="py-2 pr-2">Alimento</th>
                    <th className="py-2 pr-2">Porção de referência</th>
                    <th className="py-2 pr-2">kcal/porção</th>
                    <th className="py-2 pr-2">Quantidade</th>
                    <th className="py-2">Total estimado</th>
                  </tr>
                </thead>
                <tbody>
                  {compared.map((f) => (
                    <tr key={f.id} className="border-t border-tinta/10 align-top">
                      <th scope="row" className="py-2 pr-2 font-bold">{f.name}</th>
                      <td className="py-2 pr-2">{f.portionLabel}</td>
                      <td className="py-2 pr-2">{fmt(f.kcal)}</td>
                      <td className="min-w-[230px] py-2 pr-2">{qtyField(f)}</td>
                      <td className="py-2 text-lg font-extrabold">{fmt(total(f))} kcal</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 h-72 w-full" role="img" aria-label="Gráfico de barras com o total energético estimado de cada alimento">
              <ResponsiveContainer>
                <BarChart data={compared.map((f) => ({ name: f.name, kcal: Math.round(total(f)), color: catOf(f.category).color }))} margin={{ left: -8, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} />
                  <YAxis tick={{ fontSize: 11 }} width={48} />
                  <Tooltip formatter={(v) => [`${v} kcal`, 'Total estimado']} />
                  <Bar dataKey="kcal" radius={[8, 8, 0, 0]} animationDuration={500}>
                    {compared.map((f) => (
                      <Cell key={f.id} fill={catOf(f.category).color} stroke="#1f2b4d" strokeWidth={1.5} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </section>

      {active && (
        <div className="mt-8">
          <EnergyPerspective foodName={`${active.name} (${fmt(total(active))} kcal na quantidade consultada)`} kcal={total(active)} />
        </div>
      )}

      <p className="mt-6 text-xs font-semibold text-tinta-suave">
        Os dados cadastrados ficam apenas neste aparelho, sem login. Os alimentos originais não podem ser apagados; se você ajustar um deles, é possível voltar ao valor original.
      </p>

      {form && (
        <FoodForm
          initial={form.edit}
          original={form.edit ? !form.edit.custom : false}
          onRestore={
            form.edit && !form.edit.custom && isEdited(form.edit.id)
              ? () => {
                  restoreOriginal(form.edit!.id)
                  setForm(null)
                }
              : undefined
          }
          onClose={() => setForm(null)}
          onSave={(d) => {
            if (form.edit) {
              updateFood(form.edit.id, d)
            } else {
              const f = addFood(d)
              setActiveId(f.id)
            }
            setForm(null)
          }}
        />
      )}

      {confirmDel && (
        <Modal title="Excluir alimento?" onClose={() => setConfirmDel(null)}>
          <p className="font-semibold">“{confirmDel.name}” será removido deste aparelho. Os alimentos originais não são afetados.</p>
          <div className="mt-4 flex gap-3">
            <button
              className="btn"
              onClick={() => {
                deleteFood(confirmDel.id)
                setPicked((p) => p.filter((x) => x !== confirmDel.id))
                if (activeId === confirmDel.id) setActiveId('coca-cola')
                setConfirmDel(null)
              }}
            >
              Excluir
            </button>
            <button className="btn btn-ghost" onClick={() => setConfirmDel(null)}>Cancelar</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
