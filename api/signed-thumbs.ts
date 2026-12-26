import type { VercelRequest, VercelResponse } from "@vercel/node";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { createClient } from "@supabase/supabase-js";

const B2_KEY_ID = process.env.B2_KEY_ID || "";
const B2_APP_KEY = process.env.B2_APP_KEY || "";
const B2_BUCKET_NAME = process.env.B2_BUCKET_NAME || "";
const B2_REGION = process.env.B2_REGION || "eu-central-003";
const B2_ENDPOINT = process.env.B2_ENDPOINT || `https://s3.${B2_REGION}.backblazeb2.com`;

const s3 = new S3Client({
  endpoint: B2_ENDPOINT,
  region: B2_REGION,
  credentials: { accessKeyId: B2_KEY_ID, secretAccessKey: B2_APP_KEY },
  forcePathStyle: true,
});

const supabase = createClient(
  process.env.SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Same contract as the Express backend's POST /api/signed-thumbs:
// body {jobIds: string[]} → {urls: {<jobId>: <signed thumb url>}}.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const token = authHeader.slice(7);
    const { data: { user }, error: authErr } = await supabase.auth.getUser(token);
    if (authErr || !user) {
      return res.status(401).json({ error: "Invalid token" });
    }

    let body: unknown = req.body;
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch {
        body = undefined;
      }
    }
    const raw = (body as { jobIds?: unknown } | undefined)?.jobIds;
    if (!Array.isArray(raw)) {
      return res.status(400).json({ error: "jobIds array required" });
    }
    const ids = raw
      .filter((x): x is string => typeof x === "string" && UUID_RE.test(x))
      .slice(0, 200);
    if (ids.length === 0) {
      return res.status(200).json({ urls: {} });
    }

    // Only jobs owned by the caller get re-signed.
    const { data: rows } = await supabase
      .from("jobs")
      .select("id")
      .in("id", ids)
      .eq("user_id", user.id);

    const urls: Record<string, string> = {};
    await Promise.all(
      (rows || []).map(async (r: { id: string }) => {
        try {
          urls[r.id] = await makeSignedUrl(r.id);
        } catch {
          // job without a thumbnail — skip
        }
      })
    );
    return res.status(200).json({ urls });
  } catch {
    return res.status(500).json({ error: "Failed to generate URLs" });
  }
}

async function makeSignedUrl(jobId: string): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: B2_BUCKET_NAME,
    Key: `jobs/${jobId}/thumb.jpg`,
  });
  return getSignedUrl(s3, command, { expiresIn: 3600 });
}
