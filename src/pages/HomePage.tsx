export default function HomePage() {
    return (
        <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-start justify-center gap-6 px-6">
            <img
                src="/pwa-192x192.png"
                alt="ColorStack UCalgary logo"
                width={96}
                height={96}
                className="rounded-2xl"
            />
            <h1 className="text-4xl font-bold tracking-tight">
                ColorStack UCalgary
            </h1>
            <p className="text-lg text-neutral-700">
                A community for Black, Latinx, and Indigenous students in tech
                at the University of Calgary. Our new website is coming soon.
            </p>
            <a
                href="https://forms.gle/wybhVGezXmfBL9UB6"
                className="rounded-full bg-red-700 px-6 py-3 font-semibold text-white hover:bg-red-800"
            >
                Become a member
            </a>
        </main>
    );
}
