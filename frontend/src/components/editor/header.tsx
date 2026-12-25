import Script from 'next/script'
import { ChangeEvent, Dispatch, SetStateAction, useRef } from 'react'
import { FileUp, Trash2 } from 'lucide-react'

type HeaderProps = {
    code: string
    editing: Course
    setEditing: Dispatch<SetStateAction<Course>>
    handlePublish: () => void
    handleDelete: () => void
    publishDisabled?: boolean
}

export default function Header({ code, editing, setEditing, handlePublish, handleDelete, publishDisabled = false }: HeaderProps) {
    const fileInputRef = useRef<HTMLInputElement | null>(null)

    async function upload(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0]

        if (file) {
            try {
                const fileReader = new FileReader()

                fileReader.onload = async (event) => {
                    const arrayBuffer = event.target?.result

                    if (arrayBuffer) {
                        const uint8Array = new Uint8Array(arrayBuffer as ArrayBuffer)
                        // @ts-expect-error
                        // Expecting error here since pdfjsLib is not defined but imported at runtime
                        const loadingTask = pdfjsLib.getDocument({ data: uint8Array })
                        const pdf = await loadingTask.promise
                        let pdfText = ''

                        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                            const page = await pdf.getPage(pageNum)
                            const textContent = await page.getTextContent()
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            const pageText = textContent.items.map((item: any) => item.str).join('\n')
                            pdfText += pageText
                        }

                        setEditing({ ...editing, notes: `${editing.notes}\n${pdfText}` })
                        if (fileInputRef.current) {
                            fileInputRef.current.value = ''
                        }
                    }
                }

                fileReader.onerror = (error) => {
                    console.error('Error reading file:', error)
                }

                fileReader.readAsArrayBuffer(file)
            } catch (error) {
                console.error('Error loading PDF:', error)
            }
        }
    }

    const action = 'grid size-8 cursor-pointer place-items-center rounded-lg text-login-100 transition-colors'

    return (
        <header className='flex flex-wrap items-center justify-between gap-2 rounded-lg bg-login-900 py-2 pl-3 pr-2'>
            <Script src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.9.359/pdf.min.js' />
            <h1 className='text-sm font-semibold'>
                <span className='sr-only'>Editing </span>
                {code}
            </h1>
            <div className='flex items-center gap-1'>
                <input type='file' accept='.pdf' ref={fileInputRef} hidden onChange={upload} />
                <button
                    title='Upload PDF'
                    aria-label='Upload PDF'
                    className={`${action} hover:bg-login-700 hover:text-login-50`}
                    onClick={() => fileInputRef.current?.click()}
                >
                    <FileUp size={16} />
                </button>
                <button
                    title='Delete course'
                    aria-label='Delete course'
                    className={`${action} hover:bg-red-500/10 hover:text-red-400`}
                    onClick={handleDelete}
                >
                    <Trash2 size={16} />
                </button>
                <button
                    className='ml-1 h-8 cursor-pointer rounded-lg bg-login px-4 text-sm font-medium text-black
                        hover:bg-login/90 disabled:cursor-not-allowed disabled:bg-login-600 disabled:text-login-200'
                    onClick={handlePublish}
                    disabled={publishDisabled}
                    title={publishDisabled ? 'No changes to save' : undefined}
                >
                    Save
                </button>
            </div>
        </header>
    )
}
