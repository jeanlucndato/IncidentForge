import { SimulationState } from '@/types/incident';

interface SimulationReportProps {
    state: SimulationState;
    onExit: () => void;
}

export function SimulationReport({ state, onExit }: SimulationReportProps) {
    const goodActions = state.history.filter(h => h.analysis?.isGood).length;
    const badActions = state.history.filter(h => h.analysis && !h.analysis.isGood).length;

    return (
        <div className="p-8 text-center animate-in fade-in slide-in-from-bottom-4 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 text-zinc-900 dark:text-zinc-50">Simulation Completed</h2>

            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                    <div className="text-3xl font-mono font-bold text-blue-600">{state.score}</div>
                    <div className="text-xs uppercase text-zinc-500">Final Score</div>
                </div>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-3xl font-mono font-bold text-green-600">{goodActions}</div>
                    <div className="text-xs uppercase text-zinc-500">Good Moves</div>
                </div>
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <div className="text-3xl font-mono font-bold text-red-600">{badActions}</div>
                    <div className="text-xs uppercase text-zinc-500">Mistakes</div>
                </div>
            </div>

            <div className="text-left bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 mb-8 max-h-60 overflow-y-auto">
                <h3 className="font-bold mb-2 border-b pb-2">Analysis Log</h3>
                <ul className="space-y-2 text-sm">
                    {state.history.filter(h => h.type === 'User').map((h, i) => (
                        <li key={i} className="flex justify-between items-start gap-4">
                            <span className="text-zinc-700 dark:text-zinc-300">{h.message}</span>
                            {h.analysis && (
                                <span className={`text-xs px-2 py-0.5 rounded ${h.analysis.isGood ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {h.analysis.feedback}
                                </span>
                            )}
                        </li>
                    ))}
                </ul>
            </div>

            <button
                onClick={onExit}
                className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
            >
                Retourner au Tableau de Bord
            </button>
        </div>
    );
}
