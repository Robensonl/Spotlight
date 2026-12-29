'use client'

import {
  Popover,
  PopoverButton,
  PopoverPanel,
} from '@headlessui/react'
import clsx from 'clsx'

export function Dropdown({ children }) {
  return (
    <Popover className="relative">
      {children}
    </Popover>
  )
}

export function DropdownButton({ children, className, outline = false }) {
  return (
    <PopoverButton
      className={clsx(
        'inline-flex items-center gap-2 px-3 py-2 text-sm font-medium transition',
        outline
          ? 'bg-white text-zinc-900 hover:bg-zinc-50 border border-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-700'
          : 'border border-[#1E293B] bg-[#131922] text-[#F8FAFC] hover:border-[#06B6D4] hover:bg-[#06B6D4]/10 hover:text-[#22D3EE]',
        'rounded-md',
        className,
      )}
    >
      {children}
    </PopoverButton>
  )
}

export function DropdownMenu({ children, className }) {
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

export function DropdownItem({ children, href, onClick, className }) {
  const baseClass = clsx(
    'block w-full px-4 py-2 text-left text-sm',
    'text-[#CBD5E1]',
    'hover:bg-[#06B6D4]/15 hover:text-[#22D3EE]',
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
