'use client'

import { clsx } from 'clsx'
import { forwardRef, type InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement>

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={clsx(
        'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none transition-all focus:border-violet-500 focus:ring-1 focus:ring-violet-500',
        className,
      )}
      {...props}
    />
  )
})

Input.displayName = 'Input'
