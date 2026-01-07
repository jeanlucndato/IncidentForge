'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SCENARIOS } from '@/data/scenarios';
import { IncidentCategory } from '@/types/incident';

export default function ScenariosPage() {
    const [selectedCategory, setSelectedCategory] = useState<IncidentCategory | 'All'>('All');

    const categories: IncidentCategory[] = ['Réseau', 'Poste de Travail', 'Comptes', 'Périphériques', 'Email', 'Applications', 'Sécurité'];

    const filteredScenarios = selectedCategory === 'All'
        ? SCENARIOS
        : SCENARIOS.filter(s => s.category === selectedCategory);

    return (
        <div className="flex min-h-screen flex-col items-center bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans">
            <main className="flex flex-col items-center w-full max-w-6xl px-6 py-20 gap-12">
                <header className="flex w-full justify-between items-center">
                    <Link href="/" className="text-sm font-medium text-zinc-500 hover:text-blue-500 transition-colors">
                        ← Retour à l'Accueil
                    </Link>
                </header>

                <div className="space-y-4 text-center">
                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
                        Scénarios de Formation
                    </h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        Choisissez un incident à résoudre parmi la liste.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                    <button
                        onClick={() => setSelectedCategory('All')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === 'All'
                                ? 'bg-blue-600 text-white'
                                : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800'
                            }`}
                    >
                        Tous
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === cat
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                    {filteredScenarios.map((scenario) => (
                        <div key={scenario.id} className="flex flex-col p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors shadow-sm cursor-default">
                            <div className="flex items-center justify-between mb-4">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${scenario.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                        scenario.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-red-100 text-red-700'
                                    }`}>
                                    {scenario.difficulty}
                                </span>
                                <span className="text-xs text-zinc-400 font-mono">{scenario.category}</span>
                            </div>
                            <h3 className="text-lg font-bold mb-2">{scenario.title}</h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 flex-grow line-clamp-3">
                                {scenario.description}
                            </p>
                            <Link
                                href={`/simulation/${scenario.id}`}
                                className="w-full py-2 px-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-lg text-center font-medium hover:opacity-90 transition-opacity"
                            >
                                Lancer la Simulation
                            </Link>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
