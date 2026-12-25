'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import ToolTips from './toolTips'

export default function ToolTipsButton() {
    const [open, setOpen] = useState(false)

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) {
                return
            }

            const target = event.target
            if (target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select'))) {
                return
            }

            if (event.key.toLowerCase() === 'q') {
                setOpen((previous) => !previous)
            } else if (event.key === 'Escape') {
                setOpen(false)
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    return (
        <>
            <button
                className='hidden lg:flex w-full p-3 bg-login-900 rounded-xl cursor-pointer border border-login-800/50
                hover:bg-login-800 transition-colors items-center shadow-sm'
                aria-expanded={open}
                aria-keyshortcuts='Q'
                onClick={() => setOpen(true)}
            >
                <div className='w-6 h-6 bg-login-400 rounded-lg grid place-items-center mr-3 text-login-950 font-bold text-xs'>Q</div>
                <span className='text-sm text-login-200 font-medium'>Tooltips</span>
            </button>
            {open && createPortal(<ToolTips onClose={() => setOpen(false)} />, document.body)}
        </>
    )
}
