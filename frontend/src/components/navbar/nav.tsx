import { Trophy } from 'lucide-react'
import Link from 'next/link'
import config from '@config'
import { cookies } from 'next/headers'
import { Navbar, NavItem } from 'uibee/components'

export default async function Topbar() {
    const Cookies = await cookies()
    const accessToken = Cookies.get('access_token')?.value || null
    const theme = Cookies.get('theme')?.value || 'dark'

    return (
        <Navbar
            lang={null}
            disableLanguageToggle
            theme={theme}
            token={accessToken}
            loginPath={config.authPath.login}
            logoutPath={config.authPath.logout}
            innerClassName='student-nav p-1!'
        >
            <NavItem href='/course'>Home</NavItem>
            <Link
                href='/scoreboard'
                title='Scoreboard'
                aria-label='Scoreboard'
                className='flex h-16 items-center gap-2 pl-4 text-2xl hover:text-login min-[800px]:size-10
                    min-[800px]:justify-center min-[800px]:pl-0'
            >
                <Trophy size={21} aria-hidden />
                <span className='min-[800px]:hidden'>Scoreboard</span>
            </Link>
            <NavItem href='/grades'>Exam statistics</NavItem>
            <NavItem href='/profile'>Profile</NavItem>
            <NavItem href='https://login.no' external>
                Login.no
            </NavItem>
        </Navbar>
    )
}
