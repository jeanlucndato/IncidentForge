import { LogEntry } from '@/types/incident';
import { clsx } from 'clsx';

interface TimelineProps {
    history: LogEntry[];
}

export function Timeline({ history }: TimelineProps) {
    return (
        <div className="flex flex-col gap-4 p-4 overflow-y-auto h-full max-h-[600px]">
            {history.map((entry, index) => (
                <div
                    key={index}
                    className={clsx(
                        "flex flex-col gap-1 p-3 rounded-lg max-w-[80%]",
                        entry.type === 'User' ? "self-end bg-blue-100 dark:bg-blue-900 ml-auto" :
                            entry.type === 'System' ? "self-start bg-zinc-100 dark:bg-zinc-800" :
                                "self-center bg-yellow-50 dark:bg-yellow-900/30 w-full text-center italic text-zinc-500"
                    )}
                >
                    <div className="text-xs text-zinc-400">
                        {entry.type === 'User' ? 'You' : 'System'} • {new Date(entry.timestamp).toLocaleTimeString()}
                    </div>
                    <div className="text-sm text-zinc-800 dark:text-zinc-200">
                        {entry.message}
                    </div>
                </div>
            ))}
            <div id="timeline-end" />
        </div>
    );
}
