'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, List, Plus, SquarePen } from 'lucide-react'

export default function Header() {
    const path = usePathname()
    const course = path.split('/')[2] || ''
    const isStudy = path.includes('study') || path.includes('files')
    const tab = 'flex h-8 items-center justify-center gap-1.5 rounded-lg text-sm font-medium transition-colors'
    const active = 'bg-login-800 text-login-50 shadow-sm'
    const inactive = 'text-login-200 hover:bg-login-800/60 hover:text-login-50'
    const action = 'grid size-8 place-items-center rounded-lg text-login-200 hover:bg-login-800 hover:text-login-50 transition-colors'

    return (
        <div className='@container flex items-center gap-1 rounded-xl border border-login-800/50 bg-login-900 p-1.5 shadow-sm'>
            <div className='grid flex-1 grid-cols-2 gap-1'>
                <Link
                    href={course && course != 'study' ? `/course/${course}` : '/'}
                    aria-current={!isStudy ? 'page' : undefined}
                    className={`${tab} ${isStudy ? inactive : active}`}
                >
                    <List size={16} aria-hidden='true' className={isStudy ? '' : 'text-login'} />
                    <span className='sr-only @min-[14rem]:not-sr-only'>Browse</span>
                </Link>
                <Link
                    href={`/course/${course}/study`}
                    aria-current={isStudy ? 'page' : undefined}
                    className={`${tab} ${isStudy ? active : inactive}`}
                >
                    <BookOpen size={16} aria-hidden='true' className={isStudy ? 'text-login' : ''} />
                    <span className='sr-only @min-[14rem]:not-sr-only'>Study</span>
                </Link>
            </div>
            <div className='flex items-center border-l border-login-700 pl-1'>
                <Link href='/edit' className={action} title='Edit courses' aria-label='Edit courses'>
                    <SquarePen size={16} aria-hidden='true' />
                </Link>
                <Link href='/add/course' className={action} title='Add course' aria-label='Add course'>
                    <Plus size={18} aria-hidden='true' />
                </Link>
            </div>
        </div>
    )
}
