import { Action } from '@/types/incident';

interface ActionPanelProps {
    actions: Action[];
    onActionSelect: (actionId: string) => void;
    disabled: boolean;
}

export function ActionPanel({ actions, onActionSelect, disabled }: ActionPanelProps) {
    if (actions.length === 0) {
        return (
            <div className="p-4 text-center text-zinc-500">
                No actions available.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-2">
            {actions.map((action) => (
                <button
                    key={action.id}
                    onClick={() => onActionSelect(action.id)}
                    disabled={disabled}
                    className="flex items-center justify-between p-4 text-left transition-colors border rounded-md border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                    <div>
                        <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">
                            {action.type}
                        </span>
                        <span className="font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {action.label}
                        </span>
                    </div>
                    {action.cost && (
                        <span className="text-xs text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">
                            -{action.cost} pts
                        </span>
                    )}
                </button>
            ))}
        </div>
    );
}
