CREATE TABLE IF NOT EXISTS card_scores (
    user_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    card_id INTEGER NOT NULL REFERENCES cards(id) ON DELETE CASCADE,
    earned_at TIMESTAMPTZ NOT NULL DEFAULT statement_timestamp(),
    PRIMARY KEY (user_id, card_id)
);

CREATE INDEX IF NOT EXISTS card_scores_card_id_idx ON card_scores(card_id);

ALTER TABLE users ADD COLUMN IF NOT EXISTS recent_activity INT8MULTIRANGE NOT NULL DEFAULT '{}';
