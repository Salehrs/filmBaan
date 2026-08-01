import { NextRequest, NextResponse } from "next/server";

const PROXY_URL = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || "";

export async function GET(req: NextRequest) {
  const src = req.nextUrl.searchParams.get("src");
  if (!src) {
    return NextResponse.json({ error: "missing src" }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(src);
  } catch {
    return NextResponse.json({ error: "invalid url" }, { status: 400 });
  }

  if (parsed.hostname !== "image.tmdb.org" && parsed.hostname !== "www.themoviedb.org") {
    return NextResponse.json({ error: "forbidden host" }, { status: 403 });
  }

  try {
    const { ProxyAgent, fetch: undiciFetch } = await import("undici");
    const dispatcher = PROXY_URL ? new ProxyAgent(PROXY_URL) : undefined;
    const res = await undiciFetch(parsed.toString(), {
      dispatcher,
      headers: { accept: "image/*" },
    });

    if (!res.ok) {
      return NextResponse.json({ error: `upstream ${res.status}` }, { status: res.status });
    }

    const contentType = res.headers.get("content-type") || "image/jpeg";
    const cacheControl = res.headers.get("cache-control") || "public, max-age=86400, s-maxage=604800";
    const buffer = Buffer.from(await res.arrayBuffer());

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": cacheControl,
      },
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 502 });
  }
}
