/// <reference types="node" />
import postgres from "postgres"

const OAUTH_SQL = `
ALTER TABLE users ADD COLUMN IF NOT EXISTS oauth_provider TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS oauth_id TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS oauth_email TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_oauth_user BOOLEAN DEFAULT FALSE;
CREATE INDEX IF NOT EXISTS idx_users_oauth ON users(oauth_provider, oauth_id);
`

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set.")
    process.exit(1)
  }
  const sql = postgres(process.env.DATABASE_URL)
  try {
    console.log("Running OAuth migration...")
    await sql.unsafe(OAUTH_SQL)
    console.log("OAuth migration completed successfully.")
  } catch (err) {
    console.error("Migration failed:", err)
    process.exit(1)
  } finally {
    await sql.end()
  }
}

main()
