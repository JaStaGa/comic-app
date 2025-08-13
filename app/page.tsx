import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to Comic App</h1>
      <p className="mb-6">
        Browse and discover comics from multiple publishers. Search by name or filter by series.
      </p>
      <Link
        href="/search"
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Search Comics
      </Link>
    </main>
  );
}
