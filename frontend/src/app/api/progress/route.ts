import config from '@config'
import { NextRequest } from 'next/server'

export async function PUT(request: NextRequest) {
    const token = request.cookies.get('access_token')?.value
    if (!token) return new Response(null, { status: 401 })

    const kind = request.nextUrl.searchParams.get('kind')
    if (kind !== 'score' && kind !== 'time') return new Response(null, { status: 400 })

    const response = await fetch(`${config.url.API}/user/${kind}`, {
        method: 'PUT',
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: await request.text()
    })

    return new Response(null, { status: response.status })
}
