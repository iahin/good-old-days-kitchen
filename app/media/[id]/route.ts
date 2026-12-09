import { database } from "@/lib/kitchen/db";
import { z } from "zod";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success || !process.env.DATABASE_URL)
    return new Response(null, { status: 404 });
  const [row] =
    await database()`select content from kitchen.media where id=${id}`;
  if (!row) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(row.content), {
    headers: {
      "Content-Type": "image/webp",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
