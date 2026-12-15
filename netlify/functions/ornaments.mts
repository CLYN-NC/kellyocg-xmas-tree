import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";

const ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
const PHOTO_RE = /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
const SHAPES = 40;

function clean(d: any) {
  if (!d || typeof d !== "object") return null;
  const str = (v: any, n: number) => (typeof v === "string" ? v.slice(0, n) : "");
  const p = Array.isArray(d.p) && d.p.length === 3 && d.p.every((x: any) => typeof x === "number" && isFinite(x) && Math.abs(x) < 20) ? d.p : null;
  const out: any = {
    shape: str(d.shape, 40), color: str(d.color, 40), finish: str(d.finish, 40),
    name: str(d.name, 60), msg: str(d.msg, 400), ts: typeof d.ts === "number" ? d.ts : Date.now(),
  };
  if (p) out.p = p;
  if (typeof d.photo === "string" && d.photo.length <= 150000 && PHOTO_RE.test(d.photo)) out.photo = d.photo;
  else out.photo = null;
  return out;
}

export default async (req: Request, context: Context) => {
  const store = getStore({ name: "ornaments", consistency: "strong" });
  const id = context.params.id;
  const json = (o: unknown, status = 200) =>
    new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

  if (req.method === "GET" && !id) {
    const { blobs } = await store.list();
    const docs = (await Promise.all(blobs.map(async (b) => {
      const data = await store.get(b.key, { type: "json", consistency: "strong" });
      return data ? { id: b.key, data } : null;
    }))).filter(Boolean);
    return json({ docs });
  }
  if (!id || !ID_RE.test(id)) return json({ error: "bad id" }, 400);
  if (req.method === "PUT") {
    let body: any;
    try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
    const d = clean(body);
    if (!d) return json({ error: "bad data" }, 400);
    await store.setJSON(id, d);
    return json({ ok: true });
  }
  if (req.method === "DELETE") {
    await store.delete(id);
    return json({ ok: true });
  }
  return json({ error: "method" }, 405);
};

export const config: Config = { path: ["/api/ornaments", "/api/ornaments/:id"] };
