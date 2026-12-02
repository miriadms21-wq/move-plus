import { useCallback, useMemo, useState } from 'react'
import { BASE_FOODS, type Food } from '../data/foods'

const KEY_CUSTOM = 'move-foods-custom-v1'
const KEY_OVERRIDES = 'move-foods-overrides-v1'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

/** kcal para uma quantidade, por regra de três a partir da porção de referência. */
export function kcalFor(food: Food, mode: 'porcoes' | 'quantidade', qty: number): number {
  if (!Number.isFinite(qty) || qty < 0) return 0
  return mode === 'porcoes' ? food.kcal * qty : food.kcal * (qty / food.portionAmount)
}

export type FoodDraft = Omit<Food, 'id' | 'custom'>

/**
 * Alimentos originais + personalizados, guardados só neste dispositivo (localStorage).
 * Os originais nunca são apagados: editá-los cria um ajuste que pode ser desfeito.
 */
export function useFoods() {
  const [custom, setCustom] = useState<Food[]>(() => read<Food[]>(KEY_CUSTOM, []))
  const [overrides, setOverrides] = useState<Record<string, Partial<Food>>>(() => read(KEY_OVERRIDES, {}))
  const [saveError, setSaveError] = useState<string | null>(null)

  const persist = (key: string, value: unknown) => {
    const ok = write(key, value)
    setSaveError(ok ? null : 'Não foi possível salvar neste dispositivo (armazenamento cheio ou bloqueado). Os dados valem só até fechar a página.')
  }

  const foods = useMemo<Food[]>(() => [...BASE_FOODS.map((f) => ({ ...f, ...(overrides[f.id] ?? {}) })), ...custom], [custom, overrides])

  const addFood = useCallback(
    (draft: FoodDraft) => {
      const food: Food = { ...draft, id: `u-${Date.now().toString(36)}`, custom: true }
      const next = [...custom, food]
      setCustom(next)
      persist(KEY_CUSTOM, next)
      return food
    },
    [custom],
  )

  const updateFood = useCallback(
    (id: string, draft: FoodDraft) => {
      if (id.startsWith('u-')) {
        const next = custom.map((f) => (f.id === id ? { ...f, ...draft } : f))
        setCustom(next)
        persist(KEY_CUSTOM, next)
      } else {
        const next = { ...overrides, [id]: draft }
        setOverrides(next)
        persist(KEY_OVERRIDES, next)
      }
    },
    [custom, overrides],
  )

  /** Só apaga alimentos cadastrados pelo usuário. */
  const deleteFood = useCallback(
    (id: string) => {
      if (!id.startsWith('u-')) return
      const next = custom.filter((f) => f.id !== id)
      setCustom(next)
      persist(KEY_CUSTOM, next)
    },
    [custom],
  )

  /** Desfaz a edição de um alimento original. */
  const restoreOriginal = useCallback(
    (id: string) => {
      const next = { ...overrides }
      delete next[id]
      setOverrides(next)
      persist(KEY_OVERRIDES, next)
    },
    [overrides],
  )

  return { foods, addFood, updateFood, deleteFood, restoreOriginal, isEdited: (id: string) => id in overrides, saveError }
}

/** Reduz uma foto escolhida para caber no armazenamento local. */
export function shrinkImage(file: File, max = 360): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * s)
      c.height = Math.round(img.height * s)
      c.getContext('2d')?.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', 0.72))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('imagem inválida'))
    }
    img.src = url
  })
}
