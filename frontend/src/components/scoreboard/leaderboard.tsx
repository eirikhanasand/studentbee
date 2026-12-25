'use client'

import { useEffect, useRef, useState } from 'react'
import { getScoreboard } from '@utils/api'
import ListHeader from './listHeader'
import ScoreBoardEntry from './scoreboardEntry'

const batch = 30

export default function Leaderboard() {
    const [rows, setRows] = useState<ScoreboardProps[]>([])
    const [limit, setLimit] = useState(batch)
    const [failed, setFailed] = useState(false)
    const [loaded, setLoaded] = useState(false)
    const sentinel = useRef<HTMLDivElement>(null)

    useEffect(() => {
        let cancelled = false
        let pending = false

        async function refresh() {
            if (document.hidden || pending) return
            pending = true
            try {
                // Refresh the entire visible range so rank changes never duplicate rows between batches.
                const result = await getScoreboard(limit + 1)
                if (cancelled) return
                if (Array.isArray(result)) setRows(result)
                setFailed(!Array.isArray(result))
            } catch {
                if (!cancelled) setFailed(true)
            } finally {
                pending = false
                if (!cancelled) setLoaded(true)
            }
        }

        void refresh()
        const timer = window.setInterval(refresh, 15000)
        document.addEventListener('visibilitychange', refresh)
        return () => {
            cancelled = true
            window.clearInterval(timer)
            document.removeEventListener('visibilitychange', refresh)
        }
    }, [limit])

    const more = rows.length > limit
    useEffect(() => {
        if (!more || !sentinel.current) return
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setLimit((size) => size + batch)
            },
            { rootMargin: '160px' }
        )
        observer.observe(sentinel.current)
        return () => observer.disconnect()
    }, [more])

    return (
        <>
            {failed && <p role='alert'>Couldn’t refresh scores. Retrying shortly.</p>}
            {!loaded && <p>Loading scores…</p>}
            {loaded && !failed && !rows.length && <p>No scores yet.</p>}
            {rows.length > 0 && (
                <div className='w-full max-w-7xl mt-8 overflow-x-auto rounded-lg border border-login-700 shadow-lg'>
                    <table className='w-full text-left border-collapse max-sm:table-fixed'>
                        <ListHeader />
                        <tbody className='divide-y divide-login-700'>
                            {rows.slice(0, limit).map((user, index) => (
                                <ScoreBoardEntry key={index} user={user} rank={user.rank ?? index + 1} />
                            ))}
                        </tbody>
                    </table>
                    {more && <div ref={sentinel} className='h-px' />}
                </div>
            )}
        </>
    )
}
