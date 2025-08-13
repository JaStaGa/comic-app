import { NextResponse } from "next/server";
const CV_BASE = "https://comicvine.gamespot.com/api";

export async function GET(req: Request) {
    const url = new URL(req.url);
    const limit = Math.min(parseInt(url.searchParams.get("limit") || "24", 10), 100);
    const page = Math.max(parseInt(url.searchParams.get("page") || "1", 10), 1);
    const offset = (page - 1) * limit;

    const name = url.searchParams.get("name");              // exact-ish
    const issueNumber = url.searchParams.get("issueNumber"); // exact
    const sort = url.searchParams.get("sort") || "cover_date:desc";

    const cv = new URL(`${CV_BASE}/issues/`);
    cv.searchParams.set("api_key", process.env.COMICVINE_API_KEY || "");
    cv.searchParams.set("format", "json");
    cv.searchParams.set("limit", String(limit));
    cv.searchParams.set("offset", String(offset));
    cv.searchParams.set("sort", sort);
    cv.searchParams.set("field_list", [
        "id", "name", "issue_number", "cover_date",
        "site_detail_url", "api_detail_url", "image", "volume"
    ].join(","));

    const filters: string[] = [];
    if (name?.trim()) filters.push(`name:${name.trim()}`);
    if (issueNumber?.trim()) filters.push(`issue_number:${issueNumber.trim()}`);
    if (filters.length) cv.searchParams.set("filter", filters.join(","));

    const res = await fetch(cv.toString(), {
        headers: { "User-Agent": process.env.COMICVINE_UA || "comic-app" },
        next: { revalidate: 60 },
    });

    if (!res.ok) {
        const text = await res.text();
        return NextResponse.json({ error: "Upstream error", detail: text }, { status: 502 });
    }
    return NextResponse.json(await res.json());
}
