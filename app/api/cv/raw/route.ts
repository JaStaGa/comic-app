import { NextResponse } from "next/server";

const CV_BASE = "https://comicvine.gamespot.com/api";

export async function GET(req: Request) {
    const url = new URL(req.url);
    const endpoint = url.searchParams.get("endpoint");
    if (!endpoint) {
        return NextResponse.json({ error: "Missing ?endpoint=" }, { status: 400 });
    }

    const cv = new URL(`${CV_BASE}/${endpoint}/`);
    cv.searchParams.set("api_key", process.env.COMICVINE_API_KEY || "");
    cv.searchParams.set("format", "json");

    const res = await fetch(cv.toString(), {
        headers: { "User-Agent": process.env.COMICVINE_UA || "comic-app" },
    });

    const data = await res.json();
    return NextResponse.json(data);
}
