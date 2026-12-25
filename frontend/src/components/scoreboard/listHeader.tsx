export default function ListHeader() {
    return (
        <thead className='text-login-300 text-[10px] sm:text-sm uppercase tracking-wider font-semibold bg-login-900 border-b border-login-700'>
            <tr>
                <th className='px-1 py-3 sm:px-6 sm:py-4 text-center w-[19%] sm:w-24'>Rank</th>
                <th className='px-1 py-3 sm:px-6 sm:py-4 text-left'>User</th>
                <th className='px-1 py-3 sm:px-6 sm:py-4 text-center w-[25%] sm:w-40'>Time</th>
                <th className='px-1 py-3 sm:px-6 sm:py-4 text-center w-[19%] sm:w-24'>Score</th>
            </tr>
        </thead>
    )
}
