import Leaderboard from '@components/scoreboard/leaderboard'

export default function Page() {
    return (
        <section className='mx-auto flex h-[calc(100dvh-var(--h-navbar)-1rem)] max-w-4xl flex-col gap-4 py-4'>
            <header>
                <h1 className='text-xl font-bold'>Scoreboard</h1>
                <p className='mt-1 text-sm opacity-70'>
                    Earn a point per correct card. To score it again, solve three other cards in the deck, or all the others in smaller
                    decks. Single-card decks have a five-minute cooldown.
                </p>
            </header>
            <Leaderboard />
        </section>
    )
}
