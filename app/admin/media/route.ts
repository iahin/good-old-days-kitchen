import { createHash } from "node:crypto";
import sharp from "sharp";
import { currentStaff } from "@/lib/kitchen/auth";
import { database } from "@/lib/kitchen/db";

const limit = 4 * 1024 * 1024;
const denied = () =>
  Response.json({ error: "Sign in to manage photos." }, { status: 401 });
export async function GET(request: Request) {
  if (!(await currentStaff())) return denied();
  const params = new URL(request.url).searchParams;
  const q = (params.get("q") ?? "").trim().slice(0, 120);
  const offset = Math.min(
    100000,
    Math.max(0, Number.parseInt(params.get("offset") ?? "", 10) || 0),
  );
  const rows =
    await database()`select name,'/media/'||id as path from kitchen.media where strpos(lower(name),lower(${q}))>0 order by created_at desc,id limit 25 offset ${offset}`;
  return Response.json(
    { photos: rows.slice(0, 24), more: rows.length > 24 },
    { headers: { "Cache-Control": "private,no-store" } },
  );
}
export async function POST(request: Request) {
  if (!(await currentStaff())) return denied();
  if (
    request.headers.get("x-kitchen-upload") !== "photo" ||
    request.headers.get("sec-fetch-site") === "cross-site"
  )
    return new Response(null, { status: 403 });
  if (!request.body || Number(request.headers.get("content-length")) > limit)
    return Response.json(
      { error: "Choose a photo under 4 MB." },
      { status: 413 },
    );
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = request.body.getReader();
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > limit) {
        await reader.cancel();
        return Response.json(
          { error: "Choose a photo under 4 MB." },
          { status: 413 },
        );
      }
      chunks.push(chunk.value);
    }
  } finally {
    reader.releaseLock();
  }
  const input = Buffer.concat(chunks);
  const jpeg = input[0] === 255 && input[1] === 216;
  const png = input
    .subarray(0, 8)
    .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const webp =
    input.toString("ascii", 0, 4) === "RIFF" &&
    input.toString("ascii", 8, 12) === "WEBP";
  if (!jpeg && !png && !webp)
    return Response.json(
      { error: "Choose a JPG, PNG or WebP photo." },
      { status: 415 },
    );
  let photo: Buffer;
  try {
    photo = await sharp(input, {
      limitInputPixels: 30000000,
      failOn: "warning",
    })
      .rotate()
      .resize({
        width: 1600,
        height: 1600,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 82 })
      .toBuffer();
  } catch {
    return Response.json(
      {
        error: "This photo could not be read. Try a smaller JPG, PNG or WebP.",
      },
      { status: 422 },
    );
  }
  if (photo.length > limit)
    return Response.json({ error: "Choose a smaller photo." }, { status: 413 });
  const name =
    (new URL(request.url).searchParams.get("name") ?? "Kitchen photo")
      .replace(/\.[^.]+$/, "")
      .trim()
      .slice(0, 120) || "Kitchen photo";
  const fingerprint = createHash("sha256").update(photo).digest("hex");
  const [row] =
    await database()`insert into kitchen.media(name,fingerprint,content) values(${name},${fingerprint},${photo}) on conflict(fingerprint) do update set fingerprint=excluded.fingerprint returning name,'/media/'||id as path`;
  return Response.json(row, { status: 201 });
}
