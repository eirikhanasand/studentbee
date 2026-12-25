'use client'

import { useState, use } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'uibee/components'
import { postCourse } from '@utils/api'

export default function Add(props: { params: Promise<{ id: string }> }) {
    const params = use(props.params)
    const id = params.id.toUpperCase()

    if (!id) {
        return <Link href='/add/course'>Add course</Link>
    }

    return <AddCourse />
}

function AddCourse() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        id: '',
        name: ''
    })

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setLoading(true)

        try {
            const result = await postCourse({ code: formData.id, name: formData.name })
            if ('error' in result) {
                toast.error(result.error)
            } else {
                toast.success('Course added successfully!')
                router.push(formData.id ? `/course/${formData.id}` : '/add/course/')
            }
        } catch (error: unknown) {
            toast.error((error as Error).message || 'An unexpected error occurred')
        } finally {
            setLoading(false)
        }
    }

    const input =
        'h-10 w-full rounded-lg border border-login-100/20 bg-login-900/60 px-3 text-base caret-login outline-hidden focus:border-login/50'

    return (
        <div className='grid min-h-full place-items-center p-2'>
            <form
                onSubmit={handleSubmit}
                className='w-full min-w-0 max-w-md space-y-5 rounded-2xl border border-login-100/20 bg-login-100/10 p-5 shadow-lg sm:p-7
                    [@media(max-height:420px)]:space-y-2 [@media(max-height:420px)]:py-2'
            >
                <h1 className='text-center text-lg font-semibold'>Add course</h1>
                <label className='grid gap-2 text-sm font-medium'>
                    Course ID
                    <input
                        value={formData.id}
                        onChange={(e) => setFormData((prev) => ({ ...prev, id: e.target.value.toUpperCase().slice(0, 10) }))}
                        placeholder='PROG1001'
                        className={input}
                        required
                    />
                </label>
                <label className='grid gap-2 text-sm font-medium'>
                    Course name
                    <input
                        value={formData.name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value.slice(0, 100) }))}
                        placeholder='Programmering'
                        className={input}
                        required
                    />
                </label>
                <button
                    type='submit'
                    disabled={loading || !formData.id.trim() || !formData.name.trim()}
                    className='h-10 w-full cursor-pointer rounded-lg bg-login font-semibold text-black transition-opacity
                        hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50'
                >
                    {loading ? 'Adding...' : 'Add course'}
                </button>
            </form>
        </div>
    )
}
