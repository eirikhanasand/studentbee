import { toggleAnswer } from '@utils/navigation'
import React, { Dispatch, SetStateAction } from 'react'

type AlternativesProps = {
    selected: number[]
    setSelected: Dispatch<SetStateAction<number[]>>
    checkAnswer: (input: number[], next?: boolean) => void
    attempted: number[]
    setAttempted: Dispatch<SetStateAction<number[]>>
    answers: number[]
    remainGreen: number[]
    wait: boolean
    indexMapping: number[]
    shuffledAlternatives: string[]
}

export default function Alternatives({
    selected,
    checkAnswer,
    attempted,
    setAttempted,
    answers,
    setSelected,
    remainGreen,
    wait,
    indexMapping,
    shuffledAlternatives
}: AlternativesProps) {
    function getColor(index: number): string {
        const originalIndex = indexMapping[index]
        if (remainGreen.includes(originalIndex)) {
            return 'bg-green-500/65'
        }

        if (!wait && attempted.includes(originalIndex)) {
            return answers.includes(originalIndex) ? 'bg-green-500/65' : 'bg-red-800/75'
        }

        if (selected.includes(originalIndex)) {
            return 'bg-login-500'
        }

        return 'bg-login-700'
    }

    return (
        <div className='grid w-full gap-2'>
            {shuffledAlternatives.map((answer, index) => (
                <button
                    key={index}
                    data-answer
                    onClick={() => {
                        const originalIndex = indexMapping[index]
                        checkAnswer([originalIndex])
                        if (answers.length > 1) setAttempted([])
                        setSelected(toggleAnswer(selected, originalIndex, answers.length > 1))
                    }}
                    className={`${getColor(index)} cursor-pointer rounded-lg text-sm flex items-center gap-2 text-left p-2 w-full`}
                >
                    <span className='min-w-[2ch] text-right tabular-nums text-login-300'>{index + 1}</span>
                    {answer}
                </button>
            ))}
        </div>
    )
}
