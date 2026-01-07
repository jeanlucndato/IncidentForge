import { Incident } from '@/types/incident';

interface SimulationHeaderProps {
    incident: Incident;
    score: number;
}

export function SimulationHeader({ incident, score }: SimulationHeaderProps) {
    return (
        <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black">
            <div className="flex items-center gap-4">
                <a href="/scenarios" className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors" title="Exit Simulation">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </a>
                <div>
                    <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                        {incident.title}
                        <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">
                            {/* @ts-ignore - Temporary until full type prop check */}
                            {incident.level || 'L1'}
                        </span>
                    </h1>
                    <div className="flex gap-4 text-xs mt-1 text-zinc-500">
                        {/* @ts-ignore */}
                        {incident.persona && (
                            <>
                                <span className="flex items-center gap-1">
                                    👤 {incident.persona.name}
                                </span>
                                <span className="flex items-center gap-1">
                                    🎭 {incident.persona.emotion}
                                </span>
                                <span className="flex items-center gap-1">
                                    🔧 Tech: {incident.persona.techLevel}
                                </span>
                            </>
                        )}
                        {!incident.persona && <span>Mode Standard</span>}
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-end">
                <span className="text-xs text-zinc-400 uppercase tracking-widest">Score Actuel</span>
                <span className={`text-2xl font-mono font-bold ${score > 80 ? 'text-green-500' : score > 50 ? 'text-yellow-500' : 'text-red-500'
                    }`}>
                    {score}
                </span>
            </div>
        </header>
    );
}
