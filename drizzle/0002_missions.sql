CREATE TABLE mission_casino_tables (player TEXT NOT NULL REFERENCES players(public_id), table_id INTEGER NOT NULL CHECK(table_id BETWEEN 0 AND 4), PRIMARY KEY(player,table_id));
