import type { FastifyReply, FastifyRequest } from 'fastify'
import run from '#db'

type Activity = { start: number; end: number }

export default async function putUserTime(req: FastifyRequest, res: FastifyReply) {
    const { start, end } = (req.body as Activity) ?? {}
    const now = Math.floor(Date.now() / 1000)
    if (
        !Number.isSafeInteger(start) ||
        !Number.isSafeInteger(end) ||
        start >= end ||
        end - start > 30 ||
        start < now - 120 ||
        end > now + 5
    ) {
        return res.status(400).send({ error: 'Invalid activity interval' })
    }

    // The row lock serializes overlapping tabs and retries. Only credit unseen seconds.
    await run(
        `
        UPDATE users
        SET time = time + ($3::bigint - GREATEST(last_active_second, $2::bigint)),
            last_active_second = $3, last_time_update = NOW(), updated_at = NOW()
        WHERE user_id = $1 AND last_active_second < $3
        `,
        [req.user!.id, start, end]
    )

    return res.status(204).send()
}
