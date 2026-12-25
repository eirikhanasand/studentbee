import type { FastifyReply, FastifyRequest } from 'fastify'
import run from '#db'

export default async function getScoreboard(req: FastifyRequest, res: FastifyReply) {
    const { limit } = req.query as { limit?: string }
    const count = limit === undefined ? null : Number(limit)
    if (count !== null && (!Number.isSafeInteger(count) || count < 1)) {
        return res.status(400).send({ error: 'Invalid leaderboard size' })
    }

    try {
        const scoreboard = await run(
            `
            SELECT name, score, time, RANK() OVER (ORDER BY score DESC)::int AS rank
            FROM users
            ORDER BY score DESC, LOWER(name), user_id
            LIMIT $1
        `,
            [count]
        )

        return res.header('Cache-Control', 'no-store').status(200).send(scoreboard.rows)
    } catch (error) {
        console.error('Error retrieving scoreboard:', error)
        return res.status(500).send({ error: 'Internal server error' })
    }
}
