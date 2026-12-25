import type { FastifyReply, FastifyRequest } from 'fastify'
import run from '#db'

type Activity = { start: number; end: number; now?: number }

export default async function putUserTime(req: FastifyRequest, res: FastifyReply) {
    const now = Math.floor(Date.now() / 1000)
    const { now: sent = now, ...activity } = (req.body as Activity) ?? {}
    const start = activity.start + now - sent
    const end = activity.end + now - sent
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

    await run(
        `
        WITH activity AS (
            SELECT int8multirange(int8range($2, $3)) AS reported,
                   int8multirange(int8range($4, NULL)) AS recent
        )
        UPDATE users
        SET time = time + (
                SELECT COALESCE(SUM(upper(span) - lower(span)), 0)
                FROM unnest(reported - recent_activity) AS span
            ),
            recent_activity = (recent_activity + reported) * recent,
            last_time_update = NOW(),
            updated_at = NOW()
        FROM activity
        WHERE user_id = $1 AND NOT recent_activity @> reported
        `,
        [req.user!.id, start, end, now - 120]
    )

    return res.status(204).send()
}
