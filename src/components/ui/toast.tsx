import { useToast } from '@/lib/hooks'

export function ToastContainer() {
    const { toasts } = useToast()

    if (toasts.length === 0) return null

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className="glass-warm rounded-xl px-5 py-3 shadow-warm-lg animate-fade-in-up max-w-sm"
                >
                    <p className="text-sm text-foreground leading-relaxed">{toast.message}</p>
                </div>
            ))}
        </div>
    )
}
