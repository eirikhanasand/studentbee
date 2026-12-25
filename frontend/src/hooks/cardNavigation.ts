import { useRouter } from 'next/navigation'
import handleCardsNavigation, { handleKeyDown } from '@parent/src/utils/navigation'
import { useEffect, useRef, useCallback, Dispatch, SetStateAction, RefObject } from 'react'
import { recordProgress } from '@utils/progress'

type UseCardNavigationProps = {
    current: number | undefined
    id: string
    card: Card
    cards: Card[]
    setAnimate: Dispatch<SetStateAction<string>>
    setAnimateAnswer: Dispatch<SetStateAction<string>>
    setSelected: Dispatch<SetStateAction<number[]>>
    selectedRef: RefObject<number[]>
    setAttempted: Dispatch<SetStateAction<number[]>>
    wait: boolean
    setWait: Dispatch<SetStateAction<boolean>>
    indexMapping: number[]
}

export const useCardNavigation = ({
    current,
    id,
    card,
    cards,
    setAnimate,
    setAnimateAnswer,
    setSelected,
    selectedRef,
    setAttempted,
    wait,
    setWait,
    indexMapping
}: UseCardNavigationProps) => {
    const router = useRouter()
    const finished = useRef(false)

    useEffect(() => {
        finished.current = false
    }, [card?.id])

    function revealAnswer() {
        finished.current = true
    }

    const checkAnswer = useCallback(
        (input: number[], next = false) => {
            if (!next && card.answers.length > 1) return

            const answers = [...new Set(input.filter((index) => index >= 0))]
            const correct =
                answers.length > 0 && answers.length === card.answers.length && card.answers.every((answer) => answers.includes(answer))

            setAttempted(answers)
            const pass = next && (finished.current || !card.answers.length)
            if (!correct && !pass) return

            if (correct && !finished.current) {
                finished.current = true
                void recordProgress({ cardId: card.id, answers })
            }

            if (next && (!wait || !correct) && current !== undefined) {
                const nextCard = current + 2 <= cards.length ? current + 2 : 0
                router.push(`/course/${id}/${nextCard}`)
                setAnimate('correct')
            }
        },
        [current, router, id, card, cards, setAnimate, setAttempted, wait]
    )

    const navigate = useCallback(
        (direction: string) => {
            handleCardsNavigation({
                direction,
                current,
                router,
                setAnimateAnswer,
                setSelected,
                checkAnswer,
                id,
                card,
                cards,
                selectedRef,
                setAttempted,
                wait,
                setWait,
                indexMapping
            })
        },
        [
            current,
            router,
            setAnimateAnswer,
            setSelected,
            checkAnswer,
            id,
            card,
            cards,
            selectedRef,
            setAttempted,
            wait,
            setWait,
            indexMapping
        ]
    )

    useEffect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        function keyDownHandler(event: any) {
            handleKeyDown({ event, navigate })
        }

        window.addEventListener('keydown', keyDownHandler)
        return () => window.removeEventListener('keydown', keyDownHandler)
    }, [navigate])

    return { navigate, checkAnswer, revealAnswer }
}
