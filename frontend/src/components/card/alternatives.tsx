import React, { Dispatch, SetStateAction } from 'react'

type AlternativesProps = {
    selected: number[]
    setSelected: Dispatch<SetStateAction<number[]>>
    animateAnswer: string
    checkAnswer: (input: number[], attempted: number[], setAttempted: Dispatch<SetStateAction<number[]>>) => void
    attempted: number[]
    setAttempted: Dispatch<SetStateAction<number[]>>
    answers: number[]
    remainGreen: number[]
    setRemainGreen: Dispatch<SetStateAction<number[]>>
    wait: boolean
    indexMapping: number[]
    shuffledAlternatives: string[]
}

export default function Alternatives({
    selected,
    animateAnswer,
    checkAnswer,
    attempted,
    setAttempted,
    answers,
    setSelected,
    remainGreen,
    setRemainGreen,
    wait,
    indexMapping,
    shuffledAlternatives
}: AlternativesProps) {
    function getColor(index: number): string {
        const originalIndex = indexMapping[index]
        if (remainGreen.includes(originalIndex)) {
            return 'bg-green-500/65'
        }

        if (!wait) {
            for (let i = 0; i < attempted.length; i++) {
                if (answers.includes(originalIndex) && attempted.includes(originalIndex)) {
                    return 'bg-green-500/65'
                }
            }
        }

        if (!wait) {
            if (attempted.includes(originalIndex) && !answers.includes(originalIndex)) {
                return 'bg-red-800/75'
            }
        }

        if (animateAnswer === originalIndex.toString()) {
            if (animateAnswer === answers.toString()) {
                if (!remainGreen.includes(originalIndex)) {
                    setRemainGreen([...remainGreen, originalIndex])
                }
                return 'bg-green-500/65'
            }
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
                    onClick={() => {
                        const originalIndex = indexMapping[index]
                        checkAnswer([originalIndex], attempted, setAttempted)
                        setSelected(
                            answers.length > 1
                                ? selected.includes(originalIndex)
                                    ? selected.filter((alternative) => alternative !== originalIndex)
                                    : [...selected, originalIndex]
                                : [originalIndex]
                        )
                        setAttempted((prev) => [...prev, originalIndex])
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
