import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useApp, type PageId } from '../state'
import { Hud } from './game'

export interface NavItem {
  id: PageId
  label: string
  icon: ReactNode
}

export interface NavGroup {
  id: string
  label: string
  /** Cor de apoio do grupo (token CSS). */
  color: string
  items: NavItem[]
}

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="font-display text-3xl font-semibold tracking-tight" aria-label="Move+, ir para o início">
      Move<span style={{ color: 'var(--color-rosam)' }}>+</span>
    </button>
  )
}

/** Menu do computador: quatro grupos em menus suspensos, com separação visual. */
function DesktopGroups({ groups }: { groups: NavGroup[] }) {
  const { page, go } = useApp()
  const [open, setOpen] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <nav ref={ref} className="hidden lg:flex items-center gap-1" aria-label="Principal">
      {groups.map((g) => {
        const active = g.items.some((i) => i.id === page)
        const isOpen = open === g.id
        return (
          <div key={g.id} className="relative">
            <button
              onClick={() => setOpen(isOpen ? null : g.id)}
              aria-expanded={isOpen}
              aria-haspopup="true"
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold uppercase tracking-wider hover:bg-tinta/5"
              style={active ? { background: g.color } : undefined}
            >
              <span className="size-2 rounded-full" style={{ background: g.color, outline: '1.5px solid var(--color-tinta)' }} aria-hidden="true" />
              {g.label}
              <ChevronDown size={14} className={isOpen ? 'rotate-180 transition' : 'transition'} />
            </button>
            {isOpen && (
              <div className="card absolute left-0 top-full z-50 mt-2 w-80 p-2" role="menu">
                <div className="mx-2 mb-2 h-1.5 rounded-full" style={{ background: g.color }} />
                {g.items.map((n) => (
                  <button
                    key={n.id}
                    role="menuitem"
                    className="nav-link"
                    aria-current={page === n.id ? 'page' : undefined}
                    onClick={() => {
                      go(n.id)
                      setOpen(null)
                    }}
                  >
                    {n.icon} {n.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}

/** Menu lateral do celular. */
function MobileDrawer({ groups, onClose }: { groups: NavGroup[]; onClose: () => void }) {
  const { page, go } = useApp()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <button className="absolute inset-0 bg-tinta/40" onClick={onClose} aria-label="Fechar menu" />
      <aside className="absolute left-0 top-0 h-full w-[84%] max-w-sm overflow-y-auto bg-creme p-4 shadow-2xl">
        <div className="mb-3 flex items-center justify-between">
          <Logo
            onClick={() => {
              go('home')
              onClose()
            }}
          />
          <button className="btn btn-ghost !p-2" onClick={onClose} aria-label="Fechar menu">
            <X size={18} />
          </button>
        </div>
        <button
          className="nav-link"
          aria-current={page === 'home' ? 'page' : undefined}
          onClick={() => {
            go('home')
            onClose()
          }}
        >
          Início
        </button>
        {groups.map((g) => (
          <div key={g.id} className="mt-4">
            <p className="nav-group-title flex items-center gap-2 px-3 pb-1">
              <span className="h-1.5 w-6 rounded-full" style={{ background: g.color }} aria-hidden="true" />
              {g.label}
            </p>
            {g.items.map((n) => (
              <button
                key={n.id}
                className="nav-link"
                aria-current={page === n.id ? 'page' : undefined}
                onClick={() => {
                  go(n.id)
                  onClose()
                }}
              >
                {n.icon} {n.label}
              </button>
            ))}
          </div>
        ))}
      </aside>
    </div>
  )
}

export function AppShell({ groups, children }: { groups: NavGroup[]; children: ReactNode }) {
  const { page, go, teen } = useApp()
  const [drawer, setDrawer] = useState(false)
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-tinta/10 bg-creme/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
          <Logo onClick={() => go('home')} />
          <DesktopGroups groups={groups} />
          <div className="flex items-center gap-2">
            {teen && <Hud />}
            <button className="btn btn-ghost !p-2 lg:hidden" onClick={() => setDrawer(true)} aria-label="Abrir menu" aria-expanded={drawer}>
              <Menu />
            </button>
          </div>
        </div>
      </header>
      {drawer && <MobileDrawer groups={groups} onClose={() => setDrawer(false)} />}
      <main id="conteudo" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-10" key={page}>
        <div className="page-in">{children}</div>
      </main>
      <footer className="border-t border-tinta/10 bg-white/60 px-4 py-6 text-center text-sm font-semibold text-tinta-suave">
        Move+ · Projeto escolar educativo · Valores baseados no 2024 Adult Compendium of Physical Activities · Não substitui orientação de profissionais de saúde.
      </footer>
    </div>
  )
}
