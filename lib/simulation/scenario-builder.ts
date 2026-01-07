import { Incident, IncidentNode, Action, IncidentCategory, UserEmotion, TechLevel } from '@/types/incident';

interface ScenarioBlueprint {
    id: string;
    title: string;
    description: string;
    category: IncidentCategory;
    level: 'L1' | 'L2' | 'L3';
    context: string;
    persona: { name: string; role: string; email?: string; emotion: UserEmotion; techLevel: TechLevel };
    symptoms: string[];
    rootCause: string;
    solution: { action: string; consequence: string };
    falseLeads: { name: string; symptom: string; trap: string }[];
    tests: { name: string; result: string; cost: number }[];
    questions: { q: string; a: string; cost: number }[];
}

export class ScenarioBuilder {
    static build(bp: ScenarioBlueprint): Incident {
        const nodes: Record<string, IncidentNode> = {};

        // 1. Start Node
        nodes['start'] = {
            id: 'start',
            description: `Utilisateur: ${bp.persona.name} (${bp.persona.role}) - Humeur: ${bp.persona.emotion}\n\n"${bp.context}"`,
            options: [
                { id: 'ack', label: 'Prendre l\'appel / Accuser réception', type: 'Question', nextNodeId: 'investigation-hub', cost: 1, consequence: `Vous: "Bonjour ${bp.persona.name}, je vais vous aider."\n${bp.persona.name}: "Merci, c'est bloquant!"` }
            ]
        };

        // 2. Investigation Hub (Central Node)
        // User always returns here until they fix it or fail.
        const hubOptions: Action[] = [];

        // Add Questions
        bp.questions.forEach((q, idx) => {
            const nodeId = `q-${idx}`;
            nodes[nodeId] = {
                id: nodeId,
                description: `Réponse: "${q.a}"`,
                options: [{ id: `ret-hub-q-${idx}`, label: 'Continuer le diagnostic', type: 'Question', nextNodeId: 'investigation-hub', cost: 0 }]
            };
            hubOptions.push({ id: `ask-${idx}`, label: q.q, type: 'Question', nextNodeId: nodeId, cost: q.cost });
        });

        // Add Tests
        bp.tests.forEach((t, idx) => {
            const nodeId = `t-${idx}`;
            nodes[nodeId] = {
                id: nodeId,
                description: `Résultat Test: ${t.result}`,
                options: [{ id: `ret-hub-t-${idx}`, label: 'Analyser d\'autres pistes', type: 'Test', nextNodeId: 'investigation-hub', cost: 0 }]
            };
            hubOptions.push({ id: `test-${idx}`, label: t.name, type: 'Test', nextNodeId: nodeId, cost: t.cost });
        });

        // Add False Leads (Traps)
        bp.falseLeads.forEach((fl, idx) => {
            const nodeId = `fl-${idx}`;
            nodes[nodeId] = {
                id: nodeId,
                description: `Erreur: ${fl.trap}. Le problème persiste.`,
                options: [{ id: `ret-hub-fl-${idx}`, label: 'Revenir en arrière (Temps perdu)', type: 'Fix', nextNodeId: 'investigation-hub', cost: 0 }],
                scoreImpact: -10, // Penalty
                feedback: 'Fausse piste suivie. Diagnostic insuffisant.'
            };
            hubOptions.push({ id: `trap-${idx}`, label: `Piste: ${fl.name}`, type: 'Fix', nextNodeId: nodeId, cost: 10, consequence: 'Application de la solution...' });
        });

        // Add The Solution
        nodes['solved'] = {
            id: 'solved',
            description: `Succès: ${bp.solution.consequence}`,
            options: [],
            isTerminal: true,
            scoreImpact: 30, // Big bonus
            feedback: 'Diagnostic correct et solution efficace.'
        };
        hubOptions.push({ id: 'solve', label: `Solution: ${bp.solution.action}`, type: 'Fix', nextNodeId: 'solved', cost: 5 });

        // Add Escalation (Fail safe)
        nodes['escalate'] = {
            id: 'escalate',
            description: 'Incident escaladé au niveau supérieur (N3).',
            options: [],
            isTerminal: true,
            scoreImpact: -20, // Penalty for giving up
            feedback: 'Escalade: Problème non résolu par le N1/N2.'
        };
        hubOptions.push({ id: 'escalate-action', label: 'Escalader au N3', type: 'Escalate', nextNodeId: 'escalate', cost: 5 });


        nodes['investigation-hub'] = {
            id: 'investigation-hub',
            description: 'Tableau de Bord Diagnostic. Que voulez-vous faire ?',
            options: hubOptions
        };

        return {
            id: bp.id,
            title: bp.title,
            description: bp.description,
            difficulty: bp.level === 'L1' ? 'Easy' : bp.level === 'L2' ? 'Medium' : 'Hard',
            level: bp.level,
            category: bp.category,
            context: bp.context,
            persona: bp.persona,
            startNodeId: 'start',
            nodes: nodes,
            rootCauses: [bp.rootCause],
            falseLeads: bp.falseLeads.map(fl => fl.name)
        };
    }
}
