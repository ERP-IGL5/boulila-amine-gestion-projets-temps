# Plan d'exécution

**Démarrage :** 14/12/2026  **Remise :** 15/12/2026

Le délai est très court. Le plan vise d'abord le **minimum exigé par l'énoncé**, puis les bonus seulement s'il reste du temps.
Chaque étape correspond à une Issue du Kanban **Suivi du projet - Gestion de projets et des temps passés**, à une branche Git et à une Pull Request.

## Vue d'ensemble

| # | Étape | Priorité | Durée estimée | Branche |
|---|---|---|---|---|
| 1 | Kanban et Issues | Obligatoire | 30 min | — |
| 2 | Vérification de l'environnement et test de connexion | Bloquant | 1 h | — |
| 3 | Modélisation (cas d'utilisation, BPMN) | Obligatoire | 1 h | `docs/modelisation` |
| 4 | Paramétrage NAV et données de test | Obligatoire | 1 h | `nav/parametrage` |
| 5 | Développement NAV (Table, Pages, Codeunit, Report) | Obligatoire | 3 h | `nav/objets` |
| 6 | Rôles, permissions et Web Services | Obligatoire | 45 min | `nav/securite-webservices` |
| 7 | Application Power Apps (5 écrans) | Obligatoire | 3 h | `powerapps/application` |
| 8 | Flux Power Automate (3 à 4 flux) | Obligatoire | 2 h | `powerautomate/flux` |
| 9 | Tests de bout en bout | Obligatoire | 45 min | `tests/scenarios` |
| 10 | Documentation (README, guides) | Obligatoire | 1 h | `docs/guides` |
| 11 | Rapport, présentation, vidéo | Obligatoire | 2 h | `rapport/final` |
| 12 | Bonus : Power BI, filtrage par utilisateur | Optionnel | si temps | `bonus/powerbi` |

## Détail des étapes

### 1. Kanban et Issues
**But :** suivre le projet comme l'exige l'énoncé (critère « Gestion de projet »).
**À faire :** créer le projet GitHub avec les colonnes Backlog, À faire, En cours, En revue, Terminé ; une Issue par étape avec une description et une date limite.
**Résultat :** chaque Pull Request ferme son Issue (`Closes #n`).

### 2. Vérification de l'environnement et test de connexion
**But :** éliminer le plus gros risque avant de développer.
**À faire :**
- vérifier que NAV est installé et accessible (client Windows ou Web, environnement de développement C/AL ou AL) ;
- vérifier l'accès à un environnement Power Platform (Power Apps, Power Automate) ;
- publier une page de test en Web Service OData et l'appeler depuis un navigateur ;
- choisir la méthode de connexion : passerelle de données locale + connecteur personnalisé, ou source intermédiaire SharePoint justifiée.

**Résultat :** la décision d'architecture est notée dans le README.

### 3. Modélisation
**But :** montrer l'analyse du processus (critère « Pertinence de l'analyse »).
**À faire :** diagramme de cas d'utilisation (3 acteurs), diagramme BPMN du circuit Brouillon → Soumis → Approuvé / Rejeté → Facturé, modèle de données.
**Résultat :** images et sources dans `docs/diagrammes/`.

### 4. Paramétrage NAV
**But :** montrer l'usage des modules standards.
**À faire :** séries de numéros `PRJ-` et `TPS-`, 3 clients, 6 ressources avec prix horaires, 4 projets avec tâches et budgets, modèle de journal projet.
**Résultat :** captures et description dans `nav/configuration/`.

### 5. Développement NAV
**But :** les 3 objets personnalisés minimum (5 prévus).
**À faire :**
- Table 50100 « Saisie de temps » avec contrôles (RG01, RG02, RG03, RG08) ;
- Page 50100 « Liste des saisies » et Page 50101 « Fiche saisie » ;
- Codeunit 50100 « Gestion temps » : `Soumettre`, `Approuver` (crée et valide la ligne du journal projet), `Rejeter`, `VerifierBudget` ;
- Report 50100 « Rentabilité projet ».

**Résultat :** objets exportés dans `nav/objets/`.

### 6. Rôles, permissions et Web Services
**À faire :** jeux de permissions `TPS-EMPLOYE`, `TPS-CHEFPROJET`, `TPS-COMPTABLE` ; 3 utilisateurs de démonstration ; publication OData de la Page 50100, des projets et des ressources.

### 7. Power Apps
**À faire :** écrans Accueil, Mes saisies, Saisie / modification, À valider, Projets ; CRUD complet ; affichage selon le rôle ; mise en page tablette ; contrôles nommés (`galSaisies`, `frmSaisie`, `btnSoumettre`…).
**Résultat :** `.msapp` et captures dans `powerapps/`.

### 8. Power Automate
**À faire :**
1. Approbation des heures (déclenché depuis Power Apps) ;
2. Notification du résultat à l'employé ;
3. Relance hebdomadaire (planifié, boucle et condition) ;
4. Alerte budget (planifié, variable de seuil), si le temps le permet.

Chaque flux a une branche « run after : has failed » qui prévient l'administrateur.
**Résultat :** flux exportés et captures dans `powerautomate/`.

### 9. Tests de bout en bout
**À faire :** un scénario par rôle (saisie, soumission, approbation, rejet puis correction, facturation, report) ; résultats notés dans `docs/tests.md`.

### 10. Documentation
**À faire :** compléter le README (installation, comptes, captures, sources), guide utilisateur, documentation technique.

### 11. Rapport, présentation, vidéo
**À faire :** rapport PDF dans `rapport/`, slides dans `presentation/`, vidéo de 5 à 8 minutes montrant le processus complet.

## Règles de travail

- Une branche par étape, une Pull Request qui ferme l'Issue correspondante.
- Un commit à chaque évolution significative, avec un message clair.
- Déplacer la carte dans le Kanban à chaque changement d'état.
