# Plan d'exécution

**Back-end :** Microsoft Dataverse (à la place de Dynamics NAV, voir README § 3)
**Démarrage :** 14/12/2026  **Remise :** 15/12/2026

Le délai est très court. Le plan vise d'abord le **minimum exigé par l'énoncé**, puis les bonus seulement s'il reste du temps.
Chaque étape correspond à une Issue du Kanban **Suivi du projet - Gestion de projets et des temps passés**, à une branche Git et à une Pull Request.

## Vue d'ensemble

| # | Étape | Priorité | Durée estimée | Branche |
|---|---|---|---|---|
| 1 | Kanban et Issues | Obligatoire | 30 min | — |
| 2 | Vérification de l'environnement Power Platform / Dataverse | Bloquant | 30 min | — |
| 3 | Modélisation (cas d'utilisation, BPMN) | Obligatoire | 1 h | `docs/modelisation` |
| 4 | Tables Dataverse et données de test | Obligatoire | 1 h 30 | `dataverse/tables` |
| 5 | Logique métier Dataverse (règles, cumuls, rapport) | Obligatoire | 2 h | `dataverse/logique` |
| 6 | Rôles de sécurité et API Web OData | Obligatoire | 45 min | `dataverse/securite` |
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

### 2. Vérification de l'environnement Power Platform / Dataverse
**But :** confirmer l'accès avant de développer.
**À faire :**
- se connecter à make.powerapps.com et make.powerautomate.com avec le compte scolaire ;
- si besoin, activer le Power Apps Developer Plan pour obtenir un environnement avec Dataverse ;
- créer une solution « Gestion des temps » avec l'éditeur `tps`.

**Résultat :** environnement prêt, choix de Dataverse justifié dans le README.

### 3. Modélisation
**But :** montrer l'analyse du processus (critère « Pertinence de l'analyse »).
**À faire :** diagramme de cas d'utilisation (3 acteurs), diagramme BPMN du circuit Brouillon → Soumis → Approuvé / Rejeté → Facturé, modèle de données.
**Résultat :** images et sources dans `docs/diagrammes/`.

### 4. Tables Dataverse et données de test
**But :** créer le modèle de données (équivalent des objets « Table » de NAV).
**À faire :**
- tables Client, Ressource, Projet, Tâche, Saisie de temps, avec leurs relations ;
- numérotation automatique `PRJ-0001` et `TPS-0001` ;
- choix Statut (Brouillon, Soumis, Approuvé, Rejeté, Facturé) ;
- formulaires et vues (équivalent des « Pages ») ;
- données de test : 3 clients, 6 ressources, 4 projets avec tâches et budgets, quelques semaines de saisies.

**Résultat :** solution exportée dans `dataverse/solution/`, données dans `dataverse/configuration/`.

### 5. Logique métier Dataverse
**But :** équivalent de la Codeunit et du Report.
**À faire :**
- règles métier : heures entre 0,25 et 12, commentaire obligatoire en cas de rejet, verrouillage hors Brouillon / Rejeté ;
- colonnes de cumul sur Projet : heures consommées, pourcentage du budget ;
- rapport « Rentabilité projet » (heures budgétées et réelles, montant facturable, marge).

### 6. Rôles de sécurité et API Web OData
**À faire :** rôles `TPS Employé` (ses saisies uniquement), `TPS Chef de projet`, `TPS Comptable` ; 3 utilisateurs de démonstration ; test d'une requête OData sur l'API Web Dataverse, documentée dans le README.

### 7. Power Apps
**À faire :** écrans Accueil, Mes saisies, Saisie / modification, À valider, Projets ; CRUD complet ; affichage selon le rôle ; mise en page tablette ; contrôles nommés (`galSaisies`, `frmSaisie`, `btnSoumettre`…).
**Résultat (15/12/2026) :** application Canvas de 5 écrans publiée et incluse dans la solution 1.0.0.4. Affichage selon le profil (mode démo : choix de la ressource et du profil à l'accueil). Documentation dans `powerapps/README.md`.

### 8. Power Automate
**À faire :**
1. Approbation des heures (déclenché depuis Power Apps) ;
2. Notification du résultat à l'employé ;
3. Relance hebdomadaire (planifié, boucle et condition) ;
4. Alerte budget (planifié, variable de seuil), si le temps le permet.

Chaque flux a une branche « run after : has failed » qui prévient l'administrateur.
**Résultat (15/12/2026) :** flux « Approbation des heures » (avec notification du résultat par e-mail) créé, enregistré et exporté dans la solution 1.0.0.5. Relance hebdomadaire et alerte budget décrites comme évolutions. Détail dans `powerautomate/README.md`.

### 9. Tests de bout en bout
**À faire :** un scénario par rôle (saisie, soumission, approbation, rejet puis correction, facturation, report) ; résultats notés dans `docs/tests.md`.
**Résultat (15/12/2026) :** 7 scénarios dont 6 conformes ; RG03 n'est pas appliquée côté API (limite documentée dans `docs/tests.md`).

### 10. Documentation
**À faire :** compléter le README (installation, comptes, captures, sources), guide utilisateur, documentation technique.

### 11. Rapport, présentation, vidéo
**Résultat (15/12/2026) :** rapport PDF de 16 pages avec diagrammes de conception et captures (`rapport/`), présentation de 16 diapositives et vidéo de démonstration de 5 min 30 (`presentation/`).

### 12. Bonus Power BI
**Résultat (15/12/2026) :** tableau de bord `powerbi/tableau-de-bord.pbix` (page « Suivi des temps et rentabilité » : 5 cartes, tableau, 3 graphiques, segments projet/employé, bouton d'effacement). Rôle de sécurité « Employé » défini mais non testé. Détail dans `powerbi/README.md`.

## Règles de travail

- Une branche par étape, une Pull Request qui ferme l'Issue correspondante.
- Un commit à chaque évolution significative, avec un message clair.
- Déplacer la carte dans le Kanban à chaque changement d'état.
