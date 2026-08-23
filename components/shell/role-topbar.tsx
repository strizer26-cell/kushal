'use client'

import { ChevronLeft, LogOut } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useApp } from '@/context/app-context'
import { cn } from '@/lib/utils'

interface RoleTopbarProps {
  roleLabel: string
  nav?: { key: string; label: string; icon?: React.ReactNode }[]
  active?: string
  onNavigate?: (key: string) => void
  right?: React.ReactNode
}

export function RoleTopbar({
  roleLabel,
  nav,
  active,
  onNavigate,
  right,
}: RoleTopbarProps) {
  const { setRole } = useApp()

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Logo showText={false} />
        <Separator orientation="vertical" className="h-6" />
        <div className="flex flex-col leading-none">
          <span className="text-sm font-semibold tracking-tight">
            Kaushal<span className="text-primary">Pulse</span>
          </span>
          <span className="text-[11px] text-muted-foreground">{roleLabel}</span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          {right}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setRole(null)}
            className="text-muted-foreground"
          >
            <LogOut data-icon="inline-start" />
            <span className="hidden sm:inline">Switch role</span>
          </Button>
        </div>
      </div>

      {nav && nav.length > 0 && (
        <nav className="mx-auto max-w-6xl px-2 sm:px-4">
          <div className="flex items-center gap-1 overflow-x-auto">
            {nav.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate?.(item.key)}
                className={cn(
                  'relative flex items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors',
                  active === item.key
                    ? 'border-primary text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground',
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

/** Small helper for a "back" action within a role view. */
export function BackLink({
  label,
  onClick,
  className,
}: {
  label: string
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
        className,
      )}
    >
      <ChevronLeft className="size-4" />
      {label}
    </button>
  )
}
