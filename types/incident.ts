export type IncidentDifficulty = 'Easy' | 'Medium' | 'Hard';

export type IncidentCategory = 'Réseau' | 'Poste de Travail' | 'Comptes' | 'Périphériques' | 'Email' | 'Applications' | 'Sécurité';
export type TechLevel = 'Faible' | 'Moyen' | 'Élevé';
export type UserEmotion = 'Calme' | 'Stressé' | 'Agacé' | 'Pressé' | 'Paniqué';

export interface UserPersona {
    role: string;
    techLevel: TechLevel;
    emotion: UserEmotion;
    name: string;
}

export interface Incident {
    id: string;
    title: string;
    description: string;
    difficulty: IncidentDifficulty;
    level: 'L1' | 'L2' | 'L3'; // Support Level
    category: IncidentCategory;
    context: string;
    persona: UserPersona;
    startNodeId: string;
    nodes: Record<string, IncidentNode>;
    // Hidden logic for the engine/feedback
    rootCauses: string[]; // List of technical root causes
    falseLeads: string[]; // List of pitfalls
}

export interface IncidentNode {
    id: string;
    description: string; // What's happening in this state (The user "sees" this)
    options: Action[];   // Available actions from this state
    isTerminal?: boolean; // If true, the simulation ends here
    scoreImpact?: number; // Direct score adjustment for reaching this node (optional)
    feedback?: string;   // Immediate feedback provided when entering this node
}

export type ActionType = 'Question' | 'Test' | 'Fix' | 'Escalate';

export interface Action {
    id: string;
    label: string;
    type: ActionType;
    nextNodeId: string; // The state this action leads to
    consequence?: string; // Textual description of what happened
    cost?: number; // Time/Score cost of this action
}

export interface SimulationState {
    incidentId: string;
    currentNodeId: string;
    history: LogEntry[];
    score: number;
    isCompleted: boolean;
    startTime: number;
    endTime?: number;
}

export interface LogEntry {
    timestamp: number;
    actionId?: string;
    nodeId: string;
    message: string;
    type: 'System' | 'User' | 'Info';
    analysis?: FeedbackAnalysis;
}

export interface FeedbackAnalysis {
    isGood: boolean;
    feedback: string;
}

export interface FeedbackReport {
    finalScore: number;
    goodDecisions: string[];
    mistakes: string[];
    missedOpportunities: string[];
    verdict: string;
}
