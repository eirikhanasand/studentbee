import { PageContainer } from 'uibee/components'
import Leaderboard from '@components/scoreboard/leaderboard'

export default function Page() {
    return (
        <PageContainer title='Scoreboard'>
            <div className='w-full h-full flex justify-start'>
                <Leaderboard />
            </div>
        </PageContainer>
    )
}
