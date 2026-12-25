import { useEffect, useRef } from 'react'
import { Keyboard, X } from 'lucide-react'

export default function ToolTips({ onClose }: { onClose: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const panel = dialog.current
        panel?.showModal()
        panel?.focus()
        return () => panel?.close()
    }, [])

    return (
        <dialog
            ref={dialog}
            aria-labelledby='shortcuts-title'
            className='outline-none m-auto w-[calc(100%-2rem)] max-w-md max-h-[90dvh] rounded-2xl border border-login-500
                bg-login-800 text-login-50 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm'
            onCancel={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose()
            }}
            onKeyDown={(event) => {
                if (event.key.toLowerCase() !== 'q' && event.key !== 'Escape') event.stopPropagation()
            }}
        >
            <div className='p-5'>
                <header className='flex items-center gap-3'>
                    <Keyboard className='text-login' size={22} aria-hidden='true' />
                    <h2 id='shortcuts-title' className='flex-1 text-lg font-semibold'>
                        Keyboard shortcuts
                    </h2>
                    <button
                        aria-label='Close shortcuts'
                        className='grid size-8 cursor-pointer place-items-center rounded-lg text-login-100 hover:bg-login-500
                            outline-none focus-visible:ring-1 focus-visible:ring-login'
                        onClick={onClose}
                    >
                        <X size={18} />
                    </button>
                </header>
                <h3 className='mt-5 mb-2 text-xs font-medium uppercase tracking-wider text-login-100'>Answers</h3>
                <Shortcut label='Choose an answer' keys={['1–9']} />
                <Shortcut label='Choose answer 10' keys={['0']} />
                <Shortcut label='Select next answer' keys={['↑', 'W']} />
                <Shortcut label='Select previous answer' keys={['↓']} />
                <Shortcut label='Move without selecting' keys={['Shift ↑', 'Shift ↓']} />
                <Shortcut label='Submit answer' keys={['Enter', '→', 'D', 'N']} />
                <h3 className='mt-4 mb-2 border-t border-login-500 pt-4 text-xs font-medium uppercase tracking-wider text-login-100'>
                    Navigation
                </h3>
                <Shortcut label='Previous question' keys={['←', 'A', 'B', 'P']} />
                <Shortcut label='Skip question' keys={['S']} />
                <Shortcut label='Toggle shortcuts' keys={['Q']} />
                <Shortcut label='Close' keys={['Esc']} />
            </div>
        </dialog>
    )
}

function Shortcut({ label, keys }: { label: string; keys: string[] }) {
    return (
        <div className='flex items-center justify-between gap-2 py-1.5 text-sm'>
            <span>{label}</span>
            <div className='flex shrink-0 gap-1.5'>
                {keys.map((key) => (
                    <kbd
                        key={key}
                        className='grid h-6 min-w-6 place-items-center rounded-md border border-login-400 bg-login-600
                            px-1.5 font-mono text-xs shadow-[0_1px_0_var(--color-login-400)]'
                    >
                        {key}
                    </kbd>
                ))}
            </div>
        </div>
    )
}
