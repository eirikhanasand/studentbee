type Progress = { cardId: number; answers: number[] } | { start: number; end: number }

export async function recordProgress(data: Progress) {
    const kind = 'cardId' in data ? 'score' : 'time'
    for (let attempt = 0; attempt < 3; attempt++) {
        if (attempt) await new Promise((resolve) => setTimeout(resolve, attempt * 1000))
        try {
            const response = await fetch(`/api/progress?kind=${kind}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...data, now: Math.floor(Date.now() / 1000) }),
                keepalive: true
            })
            if (response.ok || response.status < 500) return
        } catch {
            // Both endpoints deduplicate retries if the response was lost.
        }
    }
    console.warn('Could not sync study progress')
}
