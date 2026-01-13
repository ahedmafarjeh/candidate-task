import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md text-center space-y-4">
        <h1 className="text-2xl font-bold">
          Candidate Management
        </h1>
        <p className="text-gray-500">
          Simple CRUD app using Next.js & Tailwind
        </p>
        <Link
          href="/candidates"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Go to Candidates
        </Link>
      </div>
    </main>
  );
}
