import { NextResponse } from "next/server";
const CV_BASE = "https://comicvine.gamespot.com/api";

function fields(resource: "issue" | "volume") {
    if (resource === "issue") {
        return [
            "id", "name", "issue_number", "cover_date",
            "site_detail_url", "api_detail_url", "image", "volume"
        ].join(",");
    }
    return [
        "id", "name", "start_year", "publisher", "count_of_issues",
        "site_detail_url", "api_detail_url", "image"
    ].join(",");
}

export async function GET(req: Request) {
    const url = new URL(req.url);
    const q = url.searchParams.get("q") || "";
    const resources = (url.searchParams.get("resources") || "issue") as "issue" | "volume";
    const limit = Math.min(parseInt(url.searchParams.get("limit") || "20", 10), 100);
    const page = Math.max(parseInt(url.searchParams.get("page") || "1", 10), 1);
    const offset = (page - 1) * limit;

    const cv = new URL(`${CV_BASE}/search/`);
    cv.searchParams.set("api_key", process.env.COMICVINE_API_KEY || "");
    cv.searchParams.set("format", "json");
    cv.searchParams.set("resources", resources);
    if (q) cv.searchParams.set("query", q);
    cv.searchParams.set("limit", String(limit));
    cv.searchParams.set("offset", String(offset));
    cv.searchParams.set("field_list", fields(resources));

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
