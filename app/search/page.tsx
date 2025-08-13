"use client";

import { useState } from "react";
import Image from "next/image";
import type { CVIssue, CVSearchResponse } from "@/lib/types/comicvine";

export default function SearchPage() {
    const [q, setQ] = useState("");
    const [issueNumber, setIssueNumber] = useState("");
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<CVSearchResponse<CVIssue> | null>(null);

    async function runSearch(nextPage = 1) {
        setLoading(true);
        try {
            let url: string;
            // If we have any structured filters, use /issues; else use /search for fuzzy name
            if (issueNumber || !q) {
                const p = new URLSearchParams({ limit: "24", page: String(nextPage) });
                if (q) p.set("name", q.trim());
                if (issueNumber) p.set("issueNumber", issueNumber.trim());
                url = `/api/cv/issues?${p.toString()}`;
            } else {
                url = `/api/cv/search?q=${encodeURIComponent(q)}&resources=issue&limit=24&page=${nextPage}`;
            }

            const r = await fetch(url);
            const json: CVSearchResponse<CVIssue> = await r.json();
            setData(json);
            setPage(nextPage);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="mx-auto max-w-6xl p-4">
            <h1 className="text-2xl font-semibold mb-4">Search Comics</h1>

            <form
                onSubmit={(e) => { e.preventDefault(); runSearch(1); }}
                className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-4"
            >
                <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Name (e.g., Batman)"
                    className="border rounded px-3 py-2 md:col-span-2"
                />
                <input
                    value={issueNumber}
                    onChange={(e) => setIssueNumber(e.target.value)}
                    placeholder="Issue # (optional)"
                    className="border rounded px-3 py-2"
                />
                <button
                    type="submit"
                    className="rounded px-4 py-2 border bg-blue-600 text-white"
                    disabled={loading}
                >
                    {loading ? "Searching..." : "Search"}
                </button>
            </form>

            {data?.results?.length ? (
                <ul className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {data.results.map((it) => (
                        <li key={it.id} className="border rounded p-2">
                            {it.image?.small_url && (
                                <Image
                                    src={it.image.small_url}
                                    alt={`${it.name || "Issue"} cover`}
                                    width={200}
                                    height={300}
                                    className="w-full h-auto rounded"
                                    unoptimized
                                />
                            )}
                            <div className="mt-2 text-sm">
                                <div className="font-medium">
                                    {it.volume?.name ?? "—"} #{String(it.issue_number ?? "—")}
                                </div>
                                <div className="text-xs opacity-80">{it.name || ""}</div>
                                <div className="text-xs opacity-60">{it.cover_date || ""}</div>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="opacity-70">{loading ? "Loading…" : "No results."}</div>
            )}
        </div>
    );
}
