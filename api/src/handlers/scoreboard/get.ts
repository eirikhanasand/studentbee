import type { FastifyReply, FastifyRequest } from 'fastify'
import run from '#db'

export default async function getScoreboard(req: FastifyRequest, res: FastifyReply) {
    const { limit, versions } = req.query as { limit?: string; versions?: string }
    const count = Math.min(limit === undefined ? 10 : Number(limit), 100)
    if (!Number.isSafeInteger(count) || count < 1) {
        return res.status(400).send({ error: 'Invalid leaderboard size' })
    }

    try {
        res.header('Cache-Control', 'no-store')
        if (typeof versions === 'string') {
            const result = await run(
                `
                WITH ranked AS (
                    SELECT name, score, time, rank() OVER (ORDER BY score DESC)::int AS rank,
                           row_number() OVER (ORDER BY score DESC, lower(name), user_id) AS position
                    FROM users
                    WHERE score > 0
                    ORDER BY position
                    LIMIT $1
                ), batches AS (
                    SELECT ((position - 1) / 30)::int AS batch,
                           json_agg(to_jsonb(ranked) - 'position' ORDER BY position) AS entries
                    FROM ranked
                    GROUP BY batch
                )
                SELECT md5(entries::text) AS version,
                       CASE WHEN md5(entries::text) IS DISTINCT FROM ($2::text[])[batch + 1] THEN entries END AS rows
                FROM batches ORDER BY batch
                `,
                [count, versions.split(',')]
            )
            return res.send(result.rows)
        }

        const scoreboard = await run(
            `
            SELECT name, score, time, RANK() OVER (ORDER BY score DESC)::int AS rank
            FROM users
            WHERE score > 0
            ORDER BY score DESC, LOWER(name), user_id
            LIMIT $1
        `,
            [count]
        )

        return res.send(scoreboard.rows)
    } catch (error) {
        console.error('Error retrieving scoreboard:', error)
        return res.status(500).send({ error: 'Internal server error' })
    }
}
