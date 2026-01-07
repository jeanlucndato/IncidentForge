import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 p-8 font-sans">
      <main className="flex flex-col items-center gap-8 text-center max-w-2xl animate-in fade-in zoom-in duration-500">
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent pb-2">
            IncidentForge
          </h1>
          <p className="text-xl sm:text-2xl text-zinc-600 dark:text-zinc-400 font-light">
            Advanced IT Incident Simulation Platform
          </p>
        </div>

        <div className="flex gap-4 mt-4">
          <Link
            href="/scenarios"
            className="rounded-full bg-blue-600 px-8 py-4 text-white hover:bg-blue-700 transition-all font-medium text-lg hover:shadow-lg hover:shadow-blue-500/30"
          >
            Start Simulation
          </Link>
          <Link
            href="/docs"
            className="rounded-full border border-zinc-200 dark:border-zinc-800 px-8 py-4 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors font-medium text-lg"
          >
            Documentation
          </Link>
        </div>

        <div className="mt-16 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm max-w-sm w-full">
          <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-4">System Status</h2>
          <div className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800">
            <span className="font-medium">Core Engine</span>
            <span className="flex items-center gap-2 text-sm text-green-500 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Online
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="font-medium">Scenarios</span>
            <span className="text-sm text-blue-500 font-medium">3 Active</span>
          </div>
        </div>
      </main>

      <footer className="absolute bottom-6 text-zinc-400 text-sm">
        v0.1.0 MVP • Built for Training
      </footer>
    </div>
  );
}
