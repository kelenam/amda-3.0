import clsx from 'clsx'

const baseStyles = {
  solid:
    'inline-flex justify-center rounded-md py-2.5 px-4 text-base font-semibold tracking-tight shadow-sm',
  outline:
    'inline-flex justify-center rounded-md border py-[calc(--spacing(1)-1px)] px-[calc(--spacing(4)-1px)] text-base font-semibold tracking-tight',
}

const variantStyles = {
  solid: {
    slate:
      'bg-slate-900 text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 active:bg-slate-700 active:text-white/80 disabled:opacity-30 disabled:hover:bg-slate-900',
    crimson: 'bg-[#7E072A] text-white hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E072A] active:bg-red-700 active:text-white/80 disabled:opacity-30 disabled:hover:bg-[#7E072A]',
    primary: 'bg-primary text-white hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:bg-secondary active:text-white/80 disabled:opacity-30 disabled:hover:bg-primary',
    white:
      'bg-white text-primary hover:text-primary-dark focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:bg-red-50 active:text-[#7E072A]/80 disabled:opacity-40 disabled:hover:text-[#7E072A]',
  },
  outline: {
    slate:
      'border-slate-200 text-slate-900 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600 active:border-slate-200 active:bg-slate-50 active:text-slate-900/70 disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-transparent',
    crimson: 'border-red-300 text-[#7E072A] hover:border-red-400 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E072A] active:text-primary disabled:opacity-40 disabled:hover:border-red-300 disabled:hover:bg-transparent',
  },
}

export function Button({ className, ...props }) {
  props.variant ??= 'solid'
  props.color ??= 'slate'

  className = clsx(
    baseStyles[props.variant],
    props.variant === 'outline'
      ? variantStyles.outline[props.color]
      : props.variant === 'solid'
        ? variantStyles.solid[props.color]
        : undefined,
    className,
  )

  return typeof props.href === 'undefined' ? (
    <button className={className} {...props} />
  ) : (
    <a className={className} {...props} />
  )
}
