import { BookOpen, Calculator as CalcIcon, FlaskConical, Library, PiggyBank, Presentation as PresIcon, Salad, Scale, Sparkles, Store, Trophy, UserRound, Waypoints, Zap } from 'lucide-react'
import { AppProvider, useApp, type PageId } from './state'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Library_ from './pages/Library'
import Calculator from './pages/Calculator'
import Recommendations from './pages/Recommendations'
import Energy from './pages/Energy'
import TioEddy from './pages/TioEddy'
import Savings from './pages/Savings'
import Comparador from './pages/Comparador'
import Integracao from './pages/Integracao'
import Corpo from './pages/Corpo'
import Lab from './pages/Lab'
import Quiz from './pages/Quiz'
import Sources from './pages/Sources'
import Presentation from './pages/Presentation'
import { Confetti, Toast } from './components/game'
import { AppShell, type NavGroup } from './components/Shells'

/** Menu em quatro grupos. Itens novos entram aqui quando a tela correspondente existir. */
const GROUPS: NavGroup[] = [
  {
    id: 'movimento',
    label: 'Movimento',
    color: 'var(--color-menta)',
    items: [
      { id: 'perfil', label: 'Descubra seu esporte', icon: <UserRound size={18} /> },
      { id: 'biblioteca', label: 'Biblioteca de atividades', icon: <Library size={18} /> },
      { id: 'calculadora', label: 'Calculadora de gasto energético', icon: <CalcIcon size={18} /> },
      { id: 'recomendacoes', label: 'Recomendações por faixa etária', icon: <Sparkles size={18} /> },
    ],
  },
  {
    id: 'alimentacao',
    label: 'Alimentação',
    color: 'var(--color-lilas)',
    items: [
      { id: 'comparador', label: 'Comparador de calorias', icon: <Scale size={18} /> },
      { id: 'economia', label: 'Economia: quanto custa esse hábito?', icon: <PiggyBank size={18} /> },
      { id: 'tioeddy', label: 'Tio Eddy', icon: <Store size={18} /> },
      { id: 'energia', label: 'Energia e alimentação', icon: <Salad size={18} /> },
    ],
  },
  {
    id: 'integracao',
    label: 'Integração',
    color: 'var(--color-amarelo)',
    items: [
      { id: 'integracao', label: 'Movimento e alimentação', icon: <Waypoints size={18} /> },
      { id: 'corpo', label: 'Como o corpo utiliza energia?', icon: <Zap size={18} /> },
      { id: 'laboratorio', label: 'Laboratório de comparações', icon: <FlaskConical size={18} /> },
    ],
  },
  {
    id: 'sobre',
    label: 'Sobre o projeto',
    color: 'var(--color-rosa)',
    items: [
      { id: 'quiz', label: 'Quiz', icon: <Trophy size={18} /> },
      { id: 'fontes', label: 'Fontes científicas', icon: <BookOpen size={18} /> },
      { id: 'apresentacao', label: 'Apresentação', icon: <PresIcon size={18} /> },
    ],
  },
]

const PAGES: Record<PageId, () => React.ReactElement> = {
  home: Home,
  perfil: Profile,
  biblioteca: Library_,
  calculadora: Calculator,
  recomendacoes: Recommendations,
  energia: Energy,
  economia: Savings,
  tioeddy: TioEddy,
  comparador: Comparador,
  integracao: Integracao,
  corpo: Corpo,
  laboratorio: Lab,
  quiz: Quiz,
  fontes: Sources,
  apresentacao: Presentation,
}

function Shell() {
  const { page } = useApp()
  const Page = PAGES[page]
  // A página Tio Eddy é uma apresentação própria do produto: abre fora da moldura do Move+.
  if (page === 'tioeddy') return <TioEddy />
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">
        Pular para o conteúdo
      </a>
      <Confetti />
      <Toast />
      <AppShell groups={GROUPS}>
        <Page />
      </AppShell>
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  )
}
