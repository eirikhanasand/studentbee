import { Dispatch, SetStateAction } from 'react'
import { Eye, EyeOff, MessagesSquare, ThumbsDown, ThumbsUp } from 'lucide-react'

type QuestionFooterProps = {
    card: Card
    clientVote: 1 | 0 | -1
    handleVote: (vote: boolean) => void
    showComments: boolean
    setShowComments: Dispatch<SetStateAction<boolean>>
    comments: CardComment[]
    showAnswers: () => void
    remainGreen: number[]
}

export default function QuestionFooter({
    card,
    clientVote,
    handleVote,
    showComments,
    setShowComments,
    comments,
    showAnswers,
    remainGreen
}: QuestionFooterProps) {
    const voteButton = 'flex h-9 w-6 cursor-pointer items-center text-login-100 transition-colors'
    const actionButton = 'cursor-pointer rounded-full text-login-100 transition-colors hover:bg-login-100/10 focus-visible:outline-login'
    const hasVotes = card.rating !== 0 || card.hasVotes || card.vote != null
    const score = card.rating > 0 ? `+${card.rating}` : card.rating
    const showAnswer = card.answers.every((answer) => remainGreen.includes(answer))
    const AnswerIcon = showAnswer ? EyeOff : Eye
    const answerLabel = showAnswer ? 'Hide answer' : 'Reveal answer'
    const commentLabel = showComments ? 'Hide comments' : comments.length ? `View comments (${comments.length})` : 'Add comment'

    return (
        <div className='grid shrink-0 grid-cols-3 items-center border-t border-login-800/50 pt-4 sm:px-4'>
            <div className='flex items-center' role='group' aria-label='Question rating'>
                {hasVotes && <span className='mr-1.5 text-login-300 tabular-nums'>{score}</span>}
                <button
                    type='button'
                    title='Upvote'
                    aria-label='Upvote'
                    aria-pressed={clientVote === 1}
                    className={`${voteButton} pb-2.5 pl-2 hover:text-green-400/50 aria-pressed:text-green-400/50`}
                    onClick={() => handleVote(true)}
                >
                    <ThumbsUp className='relative z-10 translate-x-1 fill-login-900' size={16} aria-hidden='true' />
                </button>
                <button
                    type='button'
                    title='Downvote'
                    aria-label='Downvote'
                    aria-pressed={clientVote === -1}
                    className={`${voteButton} pt-2.5 pr-2 hover:text-red-400/50 aria-pressed:text-red-400/50`}
                    onClick={() => handleVote(false)}
                >
                    <ThumbsDown className='-translate-x-1' size={16} aria-hidden='true' />
                </button>
            </div>
            <button
                type='button'
                title={commentLabel}
                aria-label={commentLabel}
                aria-expanded={showComments}
                className={`${actionButton} inline-flex h-8 items-center justify-self-center gap-1.5 px-3 text-sm tabular-nums
                    aria-expanded:bg-login/10 aria-expanded:text-login`}
                onClick={() => setShowComments(!showComments)}
            >
                <MessagesSquare size={20} aria-hidden='true' />
                {comments.length > 0 && <span>{comments.length}</span>}
            </button>
            <button
                type='button'
                title={answerLabel}
                aria-label={answerLabel}
                className={`${actionButton} grid size-9 place-items-center justify-self-end`}
                onClick={showAnswers}
            >
                <AnswerIcon size={20} aria-hidden='true' />
            </button>
        </div>
    )
}
