'use client'

import { ListChecks } from 'lucide-react'
import { sendMark } from '@parent/src/utils/fetchClient'

export default function MarkAsMultipleChoice({ courseId }: { courseId: string }) {
    function markCourse() {
        sendMark({ courseId, learningBased: false })
    }

    return (
        <button
            className='flex cursor-pointer items-center gap-2 rounded-lg border border-login-500 bg-login-800 px-3 py-2
                text-sm text-login-100 transition-colors hover:border-login-400 hover:text-login-50'
            onClick={markCourse}
        >
            <ListChecks size={16} aria-hidden='true' />
            Convert to multiple choice
        </button>
    )
}
