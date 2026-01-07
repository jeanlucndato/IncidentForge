import { Incident, SimulationState, LogEntry, Action } from '@/types/incident';

export function initializeSimulation(incident: Incident): SimulationState {
    const startNode = incident.nodes[incident.startNodeId];

    if (!startNode) {
        throw new Error(`Invalid incident configuration: Start node '${incident.startNodeId}' not found.`);
    }

    const initialLog: LogEntry = {
        timestamp: Date.now(),
        nodeId: incident.startNodeId,
        message: `Incident Started: ${incident.title}. ${incident.context}`,
        type: 'System',
    };

    return {
        incidentId: incident.id,
        currentNodeId: incident.startNodeId,
        history: [initialLog],
        score: 100, // Start with perfect score, deduct for mistakes/time
        isCompleted: false,
        startTime: Date.now(),
    };
}

export function processAction(
    currentState: SimulationState,
    incident: Incident,
    actionId: string
): SimulationState {
    if (currentState.isCompleted) return currentState;

    const currentNode = incident.nodes[currentState.currentNodeId];
    const action = currentNode.options.find(a => a.id === actionId);

    if (!action) {
        console.warn(`Action ${actionId} not found in node ${currentState.currentNodeId}`);
        return currentState;
    }

    const nextNodeId = action.nextNodeId;
    const nextNode = incident.nodes[nextNodeId];

    if (!nextNode) {
        throw new Error(`Invalid transition: Node '${nextNodeId}' not found.`);
    }

    // Calculate costs
    const actionCost = action.cost || 5;
    let nodeScoreImpact = nextNode.scoreImpact || 0;

    // Logic: "Fix" actions that don't solve it (cause loop or bad state) should penalize heavily
    // Simple heuristic for MVP: Trust scenario definitions for scoreImpact

    const newScore = Math.max(0, currentState.score - actionCost + nodeScoreImpact);

    const logs: LogEntry[] = [];

    const scoreDiff = newScore - currentState.score;
    const isGood = scoreDiff >= -5;

    // Log the user's action
    logs.push({
        timestamp: Date.now(),
        actionId: action.id,
        nodeId: currentState.currentNodeId,
        message: `Action: ${action.label} (${action.type})`,
        type: 'User',
        analysis: {
            isGood: isGood,
            feedback: action.cost && action.cost > 10 ? 'High cost action used.' : 'Standard diagnostic step.'
        }
    });

    // Log the consequence/result
    if (action.consequence) {
        logs.push({
            timestamp: Date.now() + 10,
            nodeId: nextNodeId,
            message: action.consequence,
            type: 'Info',
        });
    }

    // Log the new state description (what the user sees now)
    logs.push({
        timestamp: Date.now() + 20,
        nodeId: nextNodeId,
        message: nextNode.description,
        type: 'System',
    });

    // Check for completion
    const isTerminal = !!nextNode.isTerminal;
    if (isTerminal) {
        logs.push({
            timestamp: Date.now() + 30,
            nodeId: nextNodeId,
            message: 'Simulation Ended.',
            type: 'System',
        });
    }

    return {
        ...currentState,
        currentNodeId: nextNodeId,
        history: [...currentState.history, ...logs],
        score: newScore,
        isCompleted: isTerminal,
        endTime: isTerminal ? Date.now() : undefined,
    };
}
