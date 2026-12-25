'use client'

import React from 'react'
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

    return (
        <div className='w-full grid grid-cols-6 xl:grid-cols-8 gap-2 h-full max-h-full rounded-lg overflow-hidden'>
            {study && <Study courseCode={id} courseId={courseId} fileId={fileId} value={fileContent} />}
            {!study && (
                <div className={'w-full col-span-6 max-h-full overflow-hidden flex flex-col'}>
                    <Cards key={`${id}-${current}`} course={course} id={id} current={current} />
                </div>
            )}
            {!study && <Elements id={id} current={current} course={course} />}
        </div>
    )
}
