import { useState } from 'react'
import { BookOpen, FileText, Info } from 'lucide-react'
import Editor from '../editor/editor'
import MarkAsMultipleChoice from './markAsMultipleChoice'
import { updateFile } from '@parent/src/utils/fetchClient'

type StudyProps = {
    courseCode: string
    courseId: number | null
    fileId: number | null
    value: string[]
    name?: string
}

export default function Study({ courseCode, courseId, fileId, value }: StudyProps) {
    const [content, setContent] = useState<string[]>(value)

    function handleChange(text: string) {
        setContent(text.split('\n'))
    }

    function save() {
        if (!courseId || !fileId) {
            return
        }

        updateFile({ id: fileId, content: content.join('\n') })
    }

    return (
        <section className='col-span-full flex min-h-0 flex-col gap-4 overflow-auto rounded-2xl bg-login-900 p-4 sm:p-6'>
            <header className='flex flex-wrap items-center justify-between gap-3'>
                <div className='flex flex-wrap items-center gap-2'>
                    <BookOpen size={20} className='text-login' aria-hidden='true' />
                    <h1 className='text-lg font-semibold'>Learning material</h1>
                    <span className='rounded-md bg-login-600 px-2 py-1 font-mono text-xs text-login-100'>{courseCode}</span>
                </div>
                <MarkAsMultipleChoice courseId={courseCode} />
            </header>
            <p className='flex items-start gap-2 text-sm text-login-100'>
                <Info size={16} className='mt-0.5 shrink-0' aria-hidden='true' />
                This exam allows study aids and does not use multiple-choice questions.
            </p>
            {fileId ? (
                <Editor
                    key={fileId}
                    courseId={String(courseId ?? '')}
                    value={value}
                    customSaveLogic={true}
                    save={save}
                    className='min-h-48 flex-1 overflow-auto rounded-xl border border-login-600 bg-login-800 p-4
                        focus-within:border-login/50 sm:p-5 [&_h1.text-lg]:text-login-100'
                    placeholder='Start writing in Markdown…'
                    placeholderClassName='min-h-32 placeholder:text-login-200'
                    onChange={handleChange}
                />
            ) : (
                <div className='flex min-h-48 flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-login-600 bg-login-800'>
                    <FileText className='text-login-200' size={32} aria-hidden='true' />
                    <p className='text-sm text-login-100'>No study file is open.</p>
                </div>
            )}
        </section>
    )
}
