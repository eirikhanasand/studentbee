export default function ListHeader() {
    return (
        <thead className='sticky top-0 bg-login-700 text-xs sm:text-sm'>
            <tr>
                <th className='px-2 py-3 text-center w-14 sm:w-24'>Rank</th>
                <th className='px-2 py-3 text-left'>User</th>
                <th className='px-2 py-3 text-center w-24 sm:w-40'>Time</th>
                <th className='px-2 py-3 text-center w-14 sm:w-24'>Score</th>
            </tr>
        </thead>
    )
}
