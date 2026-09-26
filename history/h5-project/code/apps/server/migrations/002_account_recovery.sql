CREATE TABLE IF NOT EXISTS account_recovery (
  user_id uuid PRIMARY KEY REFERENCES users(id),
  nickname text NOT NULL CHECK (char_length(nickname) BETWEEN 2 AND 20),
  nickname_key text NOT NULL UNIQUE,
  recovery_hash text NOT NULL CHECK (recovery_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
