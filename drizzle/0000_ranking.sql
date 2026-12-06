CREATE TABLE players (owner TEXT PRIMARY KEY NOT NULL, public_id TEXT NOT NULL UNIQUE, nickname TEXT NOT NULL UNIQUE COLLATE NOCASE);
--> statement-breakpoint
CREATE TABLE records (player TEXT NOT NULL REFERENCES players(public_id), game TEXT NOT NULL, score INTEGER NOT NULL CHECK(score >= 0), PRIMARY KEY(player,game));
--> statement-breakpoint
CREATE INDEX leaderboard_scores ON records(game,score DESC);
