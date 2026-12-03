import { Link } from "react-router";

export default function NotFoundPage() {
    return (
        <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-start justify-center gap-4 px-6">
            <h1 className="text-4xl font-bold tracking-tight">
                Page not found
            </h1>
            <p className="text-lg text-neutral-700">
                The page you're looking for doesn't exist.
            </p>
            <Link to="/" className="font-semibold text-red-700 underline">
                Back to home
            </Link>
        </main>
    );
}
