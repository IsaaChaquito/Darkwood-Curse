import { HTMLAttributes, forwardRef, ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

/**
 * Badge variant types
 */
export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'mystery'

/**
 * Badge size types
 */
export type BadgeSize = 'sm' | 'md' | 'lg'

/**
 * Badge component props
 */
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  icon?: LucideIcon
  children: ReactNode
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-gray-700 text-gray-100 border-gray-600',
  primary: 'bg-primary-600/20 text-primary-300 border-primary-600/50',
  success: 'bg-green-600/20 text-green-300 border-green-600/50',
  warning: 'bg-yellow-600/20 text-yellow-300 border-yellow-600/50',
  danger: 'bg-red-600/20 text-red-300 border-red-600/50',
  mystery: 'bg-purple-600/20 text-purple-300 border-purple-600/50',
}

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
}

/**
 * Reusable Badge component for labels and tags
 * Supports icons and multiple variants
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      children,
      variant = 'default',
      size = 'md',
      icon: Icon,
      className = '',
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center font-medium rounded-md border'

    const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`

    return (
      <span ref={ref} className={combinedClassName} {...props}>
        {Icon && <Icon className="mr-1 h-3 w-3" />}
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'
