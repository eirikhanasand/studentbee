import { humanizeTime } from '@utils/time'

export default function ScoreBoardEntry({ user, rank }: { user: ScoreboardProps; rank: number }) {
    return (
        <tr className='border-b border-current/5 last:border-0 hover:bg-current/5'>
            <td className='px-2 py-3 text-center opacity-70'>#{rank}</td>
            <td className='max-w-24 truncate px-2' title={user.name}>
                {user.name}
            </td>
            <td className='px-2 text-center font-mono text-xs whitespace-nowrap opacity-80 sm:text-sm'>{humanizeTime(user.time)}</td>
            <td className='px-2 text-center font-semibold text-login'>{user.score}</td>
        </tr>
    )
}
