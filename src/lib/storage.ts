import path from "path";
import fs from "fs/promises";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * Storage layer for inquiry + waitlist submissions.
 *
 * Behavior:
 *  - If SUPABASE_URL and SUPABASE_SERVICE_KEY are set → write to Supabase.
 *  - Otherwise → fall back to a local JSON file in ./data (dev only).
 *
 * This keeps local dev frictionless (no DB required) while production
 * (Vercel) uses a real, persistent Postgres database.
 */

type Bucket = "inquiries" | "waitlist";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;

let _client: SupabaseClient | null = null;
function getClient(): SupabaseClient | null {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) return null;
  if (!_client) {
    _client = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
      auth: { persistSession: false },
    });
  }
  return _client;
}

async function writeToSupabase(bucket: Bucket, record: Record<string, unknown>) {
  const client = getClient()!;
  const { error } = await client.from(bucket).insert(record);
  if (error) throw new Error(`Supabase insert failed: ${error.message}`);
}

async function writeToFile(bucket: Bucket, record: Record<string, unknown>) {
  const DATA_DIR = path.join(process.cwd(), "data");
  const file = path.join(DATA_DIR, `${bucket}.json`);

  let existing: unknown[] = [];
  try {
    const raw = await fs.readFile(file, "utf8");
    existing = JSON.parse(raw);
  } catch {
    // File doesn't exist yet — start fresh.
  }

  existing.push(record);
  await fs.writeFile(file, JSON.stringify(existing, null, 2), "utf8");
}

export async function appendSubmission(
  bucket: Bucket,
  record: Record<string, unknown>
): Promise<void> {
  if (getClient()) {
    await writeToSupabase(bucket, record);
  } else {
    await writeToFile(bucket, record);
  }
}
