export type CVImage = {
    icon_url: string; thumb_url: string; small_url: string;
    medium_url: string; super_url: string;
};

export type CVPublisher = { id: number; name: string } | null;

export type CVVolumeLite = {
    id: number;
    name: string;
    start_year?: string | null;
    publisher?: CVPublisher;
    count_of_issues?: number | null;
    site_detail_url?: string | null;
    api_detail_url?: string | null;
    image?: CVImage | null;
};

export type CVIssue = {
    id: number;
    name: string | null;
    issue_number: string | number | null;
    cover_date: string | null;
    site_detail_url: string | null;
    api_detail_url: string | null;
    image: CVImage | null;
    volume: CVVolumeLite | null;
};

export type CVSearchResponse<T> = {
    status_code: number;
    number_of_page_results: number;
    number_of_total_results: number;
    results: T[];
};
