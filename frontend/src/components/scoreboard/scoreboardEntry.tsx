import { humanizeTime } from '@utils/time'
import type { JSX } from 'react'

type ScoreBoardEntryProps = {
    user: ScoreboardProps
    rank: number
}

export default function ScoreBoardEntry({ user, rank }: ScoreBoardEntryProps): JSX.Element {
    const time = humanizeTime(user.time)

    let rankColor = 'text-login-200'
    if (rank === 1) rankColor = 'text-yellow-500'
    else if (rank === 2) rankColor = 'text-gray-400'
    else if (rank === 3) rankColor = 'text-amber-600'
    else if (rank <= 10) rankColor = 'text-login'

    return (
        <tr className='bg-login-600 hover:bg-login-500/60 transition-colors border-b border-login-700 last:border-0'>
            <td className={`px-1 py-3 sm:px-6 sm:py-4 font-bold text-sm sm:text-xl text-center ${rankColor}`}>#{rank}</td>
            <td className='px-1 py-3 sm:px-6 sm:py-4 font-medium text-login-50 truncate max-w-xs text-xs sm:text-base' title={user.name}>
                {user.name}
            </td>
            <td className='px-1 py-3 sm:px-6 sm:py-4 text-login-200 font-mono text-[11px] sm:text-sm text-center'>{time}</td>
            <td className='px-1 py-3 sm:px-6 sm:py-4 font-bold text-login text-sm sm:text-lg text-center'>{user.score}</td>
        </tr>
    )
}
