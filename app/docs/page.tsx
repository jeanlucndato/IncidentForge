import Link from "next/link";

export default function DocsPage() {
    return (
        <div className="flex min-h-screen flex-col items-center bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans">
            <main className="flex flex-col w-full max-w-3xl px-6 py-20 gap-8">
                <Link href="/" className="text-sm font-medium text-zinc-500 hover:text-blue-500 transition-colors">
                    ← Retour à l'Accueil
                </Link>

                <h1 className="text-4xl font-bold tracking-tight">Documentation</h1>

                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Philosophie</h2>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        IncidentForge n'est pas un tutoriel. C'est un <strong>simulateur décisionnel</strong> conçu pour reproduire l'ambiguïté et la pression des environnements de support IT réels.
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        Dans la vraie vie, "tout redémarrer" peut fonctionner, mais cela dérange 50 utilisateurs. Un vrai professionnel diagnostique d'abord. IncidentForge évalue votre logique, pas seulement le résultat.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Comment Jouer</h2>
                    <ul className="list-disc pl-5 space-y-2 text-zinc-600 dark:text-zinc-400">
                        <li><strong>Analysez le Contexte :</strong> Lisez attentivement le ticket initial et la plainte utilisateur.</li>
                        <li><strong>Choisissez vos Actions :</strong> Vous pouvez Poser des Questions, Lancer des Tests, Appliquer des Correctifs ou Escalader.</li>
                        <li><strong>Gérez le Coût :</strong> Chaque action coûte des "points" (Temps/Effort). Un diagnostic efficace donne un meilleur score.</li>
                        <li><strong>Observez la Timeline :</strong> Le système enregistre chaque étape relative au flux de l'incident.</li>
                    </ul>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Système de Score</h2>
                    <div className="p-4 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800">
                        <ul className="space-y-2 text-sm">
                            <li className="flex justify-between"><span>Score de Départ</span> <span className="font-mono">100</span></li>
                            <li className="flex justify-between text-zinc-500"><span>Question Standard</span> <span className="font-mono">-2</span></li>
                            <li className="flex justify-between text-zinc-500"><span>Test Standard</span> <span className="font-mono">-3 à -5</span></li>
                            <li className="flex justify-between text-amber-600"><span>Reboot/Fix Lourd</span> <span className="font-mono">-10 à -20</span></li>
                            <li className="flex justify-between text-red-600"><span>Erreur Critique</span> <span className="font-mono">-50+</span></li>
                            <li className="flex justify-between text-green-600"><span>Bonus Résolution</span> <span className="font-mono">+20 à +50</span></li>
                        </ul>
                    </div>
                </section>

                <div className="pt-8">
                    <Link href="/scenarios" className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition-colors font-medium">
                        Essayer un Scénario
                    </Link>
                </div>
            </main>
        </div>
    );
}
