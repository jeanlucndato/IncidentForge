'use client';

import { useState, useEffect, use, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { startSimulation, submitAction } from '@/app/actions/simulation';
import { SimulationState, Incident } from '@/types/incident';
import { Timeline } from '@/components/simulation/Timeline';
import { ActionPanel } from '@/components/simulation/ActionPanel';
import { SimulationHeader } from '@/components/simulation/SimulationHeader';
import { SimulationReport } from '@/components/simulation/SimulationReport';
// We still need local incident data for static details (title, description), 
// but state logic comes from server.
import { SCENARIOS } from '@/data/scenarios';

export default function SimulationPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const unwrappedParams = use(params);
    const [incident, setIncident] = useState<Incident | null>(null);
    const [gameState, setGameState] = useState<SimulationState | null>(null);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        const init = async () => {
            const scenarioId = unwrappedParams.id;
            const foundIncident = SCENARIOS.find((s) => s.id === scenarioId);

            if (!foundIncident) {
                router.push('/');
                return;
            }
            setIncident(foundIncident);

            // Fetch initial state from Server Action
            const initialState = await startSimulation(scenarioId);
            if (initialState) {
                setGameState(initialState);
            }
        };
        init();
    }, [unwrappedParams.id, router]);

    const handleAction = async (actionId: string) => {
        if (!gameState || !incident) return;

        // Optimistic UI could be done here, but for simplicity/safety we wait for server
        startTransition(async () => {
            const newState = await submitAction(gameState, actionId);
            setGameState(newState);

            // Auto-scroll logic
            setTimeout(() => {
                const element = document.getElementById('timeline-end');
                element?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        });
    };

    if (!incident || !gameState) {
        return <div className="flex h-screen items-center justify-center">Chargement de la Simulation...</div>;
    }

    const currentOptions = incident.nodes[gameState.currentNodeId]?.options || [];

    return (
        <div className="flex flex-col h-screen bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 overflow-hidden">
            <SimulationHeader incident={incident} score={gameState.score} />

            <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
                <div className="flex-1 border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 flex flex-col justify-center">
                    {gameState.isCompleted ? (
                        <SimulationReport state={gameState} onExit={() => router.push('/scenarios')} />
                    ) : (
                        <Timeline history={gameState.history} />
                    )}
                </div>

                <div className="w-full md:w-96 bg-white dark:bg-black border-t md:border-t-0 md:border-l border-zinc-200 dark:border-zinc-800 flex flex-col">
                    <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 flex justify-between items-center">
                        <h2 className="font-semibold text-sm uppercase tracking-wider text-zinc-500">Actions Disponibles</h2>
                        {isPending && <span className="text-xs text-blue-500 animate-pulse">Traitement...</span>}
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {!gameState.isCompleted ? (
                            <ActionPanel
                                actions={currentOptions}
                                onActionSelect={handleAction}
                                disabled={isPending || gameState.isCompleted}
                            />
                        ) : (
                            <div className="p-8 text-center text-zinc-500">
                                Simulation Terminée.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
