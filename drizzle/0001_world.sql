CREATE TABLE world_runs (player TEXT NOT NULL REFERENCES players(public_id), id TEXT NOT NULL, finished INTEGER NOT NULL, xp INTEGER NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(player,id));
--> statement-breakpoint
CREATE INDEX world_week ON world_runs(finished,player);
--> statement-breakpoint
CREATE TABLE world_drafts (player TEXT PRIMARY KEY NOT NULL REFERENCES players(public_id), updated INTEGER NOT NULL, payload TEXT NOT NULL);
