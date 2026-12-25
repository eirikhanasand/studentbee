import { cookies } from 'next/headers'
import { getUser, deleteUser } from '@utils/api'
import { humanizeTime } from '@utils/time'
import { redirect } from 'next/navigation'
import { PageContainer } from 'uibee/components'

async function deleteUserAction() {
    'use server'
    const result = await deleteUser()
    if ('error' in result) {
        throw new Error(result.error)
    } else {
        const session = await cookies()
        for (const name of ['access_token', 'user_id', 'user_name', 'user_nickname', 'user_email', 'user_groups']) {
            session.delete(name)
        }
        redirect('/login')
    }
}

export default async function Profile() {
    const user = await getUser()

    if ('error' in user) {
        return <h1 className='text-xl'>Unable to find profile.</h1>
    }

    return (
        <PageContainer title='Profile'>
            <h1 className='text-2xl mb-4'>Good afternoon, {user.name}!</h1>
            <div className='space-y-2'>
                <div className='grid grid-cols-[auto_1fr] gap-4'>
                    <span className='text-xl font-semibold'>Email: </span>
                    <span className='text-xl'>{user.email}</span>
                </div>
                <div className='grid grid-cols-[auto_1fr] gap-4'>
                    <span className='text-xl font-semibold'>Score: </span>
                    <span className='text-xl'>{user.score}</span>
                </div>
                <div className='grid grid-cols-[auto_1fr] gap-4'>
                    <span className='text-xl font-semibold'>Total Time: </span>
                    <span className='text-xl'>{humanizeTime(user.time)}</span>
                </div>
                <div className='grid grid-cols-[auto_1fr] gap-4'>
                    <span className='text-xl font-semibold'>Created At: </span>
                    <span className='text-xl'>{user.createdAt ? new Date(user.createdAt).toLocaleString('nb-NO') : '—'}</span>
                </div>
                <div className='grid grid-cols-[auto_1fr] gap-4'>
                    <span className='text-xl font-semibold'>Updated At: </span>
                    <span className='text-xl'>{user.updatedAt ? new Date(user.updatedAt).toLocaleString('nb-NO') : '—'}</span>
                </div>
            </div>
            <form action={deleteUserAction} className='mt-8'>
                <button type='submit' className='bg-red-800 text-white px-4 py-2 rounded cursor-pointer'>
                    Delete Account
                </button>
            </form>
        </PageContainer>
    )
}
