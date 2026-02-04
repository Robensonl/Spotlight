'use client'

import {
  Popover,
  PopoverButton,
  PopoverPanel,
} from '@headlessui/react'
import clsx from 'clsx'

export function Dropdown({ children }: { children: React.ReactNode }) {
  return (
    <Popover className="relative">
      {children}
    </Popover>
  )
}

export function DropdownButton({
  children,
  className,
  outline = false,
}: {
  children: React.ReactNode
  className?: string
  outline?: boolean
}) {
  return (
    <PopoverButton
      className={clsx(
        'inline-flex items-center gap-2 px-3 py-2 text-sm font-medium transition',
        outline
          ? 'bg-white text-zinc-900 hover:bg-zinc-50 border border-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-700'
          : 'bg-teal-500 text-white hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700',
        'rounded-md',
        className,
      )}
    >
      {children}
    </PopoverButton>
  )
}

export function DropdownMenu({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <PopoverPanel
      anchor="bottom start"
      className={clsx(
        'z-50 mt-2 rounded-md shadow-lg ring-1 ring-black/5 dark:ring-white/10',
        'bg-white dark:bg-zinc-800',
        className,
      )}
    >
      <div className="py-1">
        {children}
      </div>
    </PopoverPanel>
  )
}

export function DropdownItem({
  children,
  href,
  onClick,
  className,
}: {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  className?: string
}) {
  const baseClass = clsx(
    'block w-full px-4 py-2 text-left text-sm',
    'text-zinc-700 dark:text-zinc-300',
    'hover:bg-zinc-100 dark:hover:bg-zinc-700',
    'transition cursor-pointer',
    className,
  )

  if (href) {
    return (
      <a href={href} className={baseClass}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={baseClass}>
      {children}
    </button>
  )
}
