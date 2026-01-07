# IncidentForge 🛡️

**Plateforme de Simulation d'Incidents IT Professionnelle**

> *IncidentForge n'est pas un jeu. C'est un simulateur tactique pour techniciens IT, conçu pour évaluer le raisonnement diagnostic, la gestion du stress et la prise de décision.*

---

## 🎯 Pourquoi ce projet ? (Importance)

Dans la formation informatique traditionnelle, on apprend souvent "comment configurer un serveur" mais rarement **"comment réagir quand tout plante à 8h59"**.

Les techniciens juniors tombent souvent dans le piège de la "devinette" (essayer des solutions au hasard) ou du "fix radical" (redémarrer le serveur pour un seul utilisateur bloqué). **IncidentForge** brise ces mauvaises habitudes en imposant :

1.  **Le Diagnostic avant l'Action** : Chaque action a un coût (temps/score). Tester au hasard est pénalisé.
2.  **L'Ambiguïté Réaliste** : Les utilisateurs mentent ("Je n'ai rien touché !"), sont stressés ou donnent des informations partielles.
3.  **La Gestion des Risques** : Redémarrer un routeur résout le bug, mais coupe 50 personnes. Est-ce la bonne décision ?

## 🚀 Comment ça marche ? (Sous le capot)

Ce projet est une application web moderne construite sur des standards d'ingénierie rigoureux.

### Architecture Technique
-   **Core** : [Next.js 15+](https://nextjs.org/) (App Router) & **TypeScript**.
-   **Simulation Engine** : Une machine à états finis (State Machine) qui gère les nœuds de décision, exécutée de manière sécurisée via des **Server Actions** (pas de triche client-side).
-   **Scenario Factory** : Utilisation du pattern `ScenarioBuilder` pour générer dynamiquement des graphes d'interrogation complexes (Questions -> Tests -> Fausses Pistes -> Résolution).
-   **Deep Metadata** : Chaque scénario inclut un **Persona** (Rôle, Émotion, Niveau Technique), des **Causes Racines** et des **Fausses Pistes** (Red Herrings).

### Flux Utilisateur
1.  **Briefing** : L'utilisateur choisit un ticket (Niveau L1 ou L2) et reçoit le contexte (ex: "Directeur Financier paniqué, écran noir").
2.  **Investigation** : Il interagit avec un chat simulé ou des outils consoles (Ping, Logs, etc.).
3.  **Décision** : Il doit filtrer le bruit (fausses pistes) et trouver la cause racine.
4.  **Feedback** : Un rapport post-mortem analyse chaque clic : "Bonne décision", "Action inutile", "Risque pris".

## ✨ Fonctionnalités Clés

-   **100+ Scénarios Typés** : Réseau, Sécurité (Ransomware), Système (BSOD), Comptes (AD/MFA)...
-   **Niveaux de Support** :
    -   **L1 (Helpdesk)** : Problèmes procéduraux (Mot de passe, Imprimante).
    -   **L2 (Admin)** : Problèmes architecturaux (VLAN, DNS, GPO).
-   **IA / Personas** : Les utilisateurs virtuels ont des émotions (Agacé, Paniqué) qui changent selon votre efficacité.
-   **Score de Compétence** : Évaluation objective basée sur l'efficacité et la sécurité des actions.

## 🛠️ Installation et Démarrage

```bash
# 1. Cloner le projet
git clone https://github.com/votre-username/incident-forge.git

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Ouvrez `http://localhost:3000` pour commencer la simulation.

## 🤝 Contribution

Projet conçu pour les portfolios d'ingénierie et la formation interne. Le code est structuré pour être facilement étendu (ajout de nouveaux nœuds ou catégories via `data/scenarios.ts`).

---
*Développé avec précision pour les professionnels de l'IT.*
