/**
 * Alimentos do Comparador de Calorias.
 * Os cinco primeiros são referências educativas aproximadas fornecidas para o projeto.
 * Não valem para todas as marcas: para um produto específico, edite com a informação do rótulo.
 * Para acrescentar alimentos fixos, basta incluir um objeto em BASE_FOODS.
 */
export type FoodCategory = 'bebidas' | 'doces' | 'salgadinhos' | 'biscoitos' | 'refeicoes'

export const CATEGORIES: { id: FoodCategory; label: string; color: string }[] = [
  { id: 'bebidas', label: 'Bebidas', color: '#9ed3f5' },
  { id: 'doces', label: 'Doces e chocolates', color: '#f3b6c8' },
  { id: 'salgadinhos', label: 'Salgadinhos', color: '#f8d77c' },
  { id: 'biscoitos', label: 'Biscoitos', color: '#d9c3a0' },
  { id: 'refeicoes', label: 'Refeições e outros alimentos', color: '#a6e3cb' },
]

export const UNITS = ['g', 'ml', 'unidade(s)'] as const
export type Unit = (typeof UNITS)[number]

export interface Food {
  id: string
  name: string
  category: FoodCategory
  brand?: string
  /** Quantidade da porção de referência (na unidade abaixo). */
  portionAmount: number
  portionUnit: Unit
  /** Descrição da porção, como aparece no cartão. */
  portionLabel: string
  /** Quilocalorias da porção de referência. */
  kcal: number
  source: string
  /** Fotografia opcional (data URL), só para alimentos cadastrados pelo usuário. */
  photo?: string
  custom?: boolean
}

export const REFERENCE_SOURCE = 'Referência educativa aproximada fornecida para o projeto Move+'

export const BASE_FOODS: Food[] = [
  { id: 'chocolate', name: 'Chocolate', category: 'doces', portionAmount: 25, portionUnit: 'g', portionLabel: '1 barra de 25 g', kcal: 135, source: REFERENCE_SOURCE },
  { id: 'coca-cola', name: 'Coca-Cola tradicional', category: 'bebidas', portionAmount: 350, portionUnit: 'ml', portionLabel: '1 lata de 350 ml', kcal: 149, source: REFERENCE_SOURCE },
  { id: 'biscoito-recheado', name: 'Biscoito recheado', category: 'biscoitos', portionAmount: 30, portionUnit: 'g', portionLabel: '3 unidades (30 g)', kcal: 145, source: REFERENCE_SOURCE },
  { id: 'macarrao-instantaneo', name: 'Macarrão instantâneo', category: 'refeicoes', portionAmount: 50, portionUnit: 'g', portionLabel: '1 pacote de 50 g', kcal: 135, source: REFERENCE_SOURCE },
  { id: 'salgadinho-chips', name: 'Salgadinho tipo chips', category: 'salgadinhos', portionAmount: 45, portionUnit: 'g', portionLabel: '1 pacote de 45 g', kcal: 230, source: REFERENCE_SOURCE },
]

export const FREQUENCIES = [
  { id: 'sem1', label: 'Uma vez por semana', perWeek: 1 },
  { id: 'sem3', label: 'Três vezes por semana', perWeek: 3 },
  { id: 'dia', label: 'Todos os dias', perWeek: 7 },
  { id: 'custom', label: 'Quantidade personalizada', perWeek: 0 },
] as const
