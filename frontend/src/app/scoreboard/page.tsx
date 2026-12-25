import { PageContainer } from 'uibee/components'
import Leaderboard from '@components/scoreboard/leaderboard'

export default function Page() {
    return (
        <PageContainer title='Scoreboard' innerClassName='min-w-0 max-sm:[&>h1]:text-3xl'>
            <div className='w-full h-full flex justify-start'>
                <Leaderboard />
            </div>
        </PageContainer>
    )
}
