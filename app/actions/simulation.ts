'use server';

import { SCENARIOS } from '@/data/scenarios';
import { initializeSimulation, processAction } from '@/lib/simulation/engine';
import { SimulationState } from '@/types/incident';

export async function startSimulation(incidentId: string): Promise<SimulationState | null> {
    const incident = SCENARIOS.find((s) => s.id === incidentId);
    if (!incident) return null;

    // In a real app with DB, we would save the state to a DB here.
    // For this stateless MVP, we return the initial state to the client, 
    // but signed/encrypted in a real app. Here we just return plain state.
    return initializeSimulation(incident);
}

export async function submitAction(
    currentState: SimulationState,
    actionId: string
): Promise<SimulationState> {
    // 1. Re-fetch the incident data (Source of Truth) to prevent client tempering with rules
    const incident = SCENARIOS.find((s) => s.id === currentState.incidentId);

    if (!incident) {
        throw new Error('Incident definition not found');
    }

    // 2. Process logic on server
    // Note: We trust 'currentState' from client for this MVP level. 
    // In production, we would fetch state from DB using a session ID.
    const newState = processAction(currentState, incident, actionId);

    return newState;
}
