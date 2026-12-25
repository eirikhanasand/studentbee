'use client'

import Link from 'next/link'
import { RotateCcw } from 'lucide-react'
import Cards from '@parent/src/components/root/cards'
import Elements from '@parent/src/components/root/elements'
import Study from '@parent/src/components/root/study'
import { usePathname } from 'next/navigation'

type CourseClientProps = {
    course: Course | null
    id: string
    current: number
    courseId: number | null
    fileId: number | null
    fileContent: string[]
}

export default function CourseClient({ course, id, current, courseId, fileId, fileContent }: CourseClientProps) {
    const path = usePathname()
    const isStudy = path.includes('study') || path.includes('files')
    const study = course?.learningBased || isStudy

    if (!study && current === -1 && course?.cards.length) {
        const count = course.cards.length
        return (
            <section className='grid w-full min-w-0 place-items-center rounded-2xl bg-login-900 p-4 text-center h-full'>
                <div className='grid min-w-0 justify-items-center gap-2'>
                    <h1 className='text-xl font-semibold'>Course complete</h1>
                    <p className='text-sm text-login-100 wrap-anywhere'>
                        {course.code} · {count} {count === 1 ? 'card' : 'cards'}
                    </p>
                    <Link
                        href={`/course/${id}/1`}
                        replace
                        className='mt-3 inline-flex items-center gap-2 rounded-lg bg-login/10 px-4 py-3
                            text-sm font-medium text-login transition-colors hover:bg-login/20'
                    >
                        <RotateCcw size={16} aria-hidden />
                        Practice again
                    </Link>
                </div>
            </section>
        )
    }

    return (
        <div className='w-full grid grid-cols-6 xl:grid-cols-8 gap-2 h-full max-h-full rounded-lg overflow-hidden'>
            {study && <Study courseCode={id} courseId={courseId} fileId={fileId} value={fileContent} />}
            {!study && (
                <div className={`w-full max-h-full overflow-hidden flex flex-col ${course ? 'col-span-6' : 'col-span-full'}`}>
                    <Cards key={`${id}-${current}`} course={course} id={id} current={current} />
                </div>
            )}
            {!study && course && <Elements id={id} current={current} course={course} />}
        </div>
    )
}
