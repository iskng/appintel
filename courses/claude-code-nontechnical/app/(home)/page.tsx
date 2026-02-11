import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-4 text-4xl font-bold">Claude Code for Non-Developers</h1>
      <p className="mb-8 max-w-lg text-lg text-fd-muted-foreground">
        A practical guide to using Claude Code for real work — no programming
        experience required.
      </p>
      <Link
        href="/docs"
        className="rounded-lg bg-fd-primary px-6 py-3 text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
      >
        Start the course
      </Link>
    </main>
  );
}
