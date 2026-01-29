import { useEffect } from 'react'
import { useUIStore, ToastType } from '@/store'
import * as Icons from 'lucide-react'

/**
 * Toast Component
 * Displays notification messages
 */
export const Toast = () => {
  const { toast, hideToast } = useUIStore()

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        hideToast()
      }, toast.duration)

      return () => clearTimeout(timer)
    }
  }, [toast, hideToast])

  if (!toast) return null

  const icons: Record<ToastType, typeof Icons.Info> = {
    info: Icons.Info,
    success: Icons.CheckCircle,
    warning: Icons.AlertTriangle,
    error: Icons.XCircle,
  }

  const colors: Record<ToastType, string> = {
    info: 'bg-blue-500/20 border-blue-500 text-blue-300',
    success: 'bg-green-500/20 border-green-500 text-green-300',
    warning: 'bg-yellow-500/20 border-yellow-500 text-yellow-300',
    error: 'bg-red-500/20 border-red-500 text-red-300',
  }

  const Icon = icons[toast.type]

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-lg border-2 shadow-lg min-w-[300px] max-w-md ${colors[toast.type]}`}
      >
        <Icon className="h-5 w-5 flex-shrink-0" />
        <p className="flex-1 text-sm font-medium">{toast.message}</p>
        <button
          onClick={hideToast}
          className="flex-shrink-0 hover:opacity-70 transition-opacity"
        >
          <Icons.X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
