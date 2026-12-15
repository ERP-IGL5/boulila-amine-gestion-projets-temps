# Documentation technique

## 1. Vue d'ensemble

| Couche | Technologie | Contenu |
|---|---|---|
| Données | Microsoft Dataverse | 5 tables, règles métier, rôles de sécurité, API Web OData |
| Interface | Power Apps (Canvas, téléphone) | 5 écrans, mode démonstration |
| Automatisation | Power Automate | Flux « Approbation des heures » |
| Restitution | Power BI Desktop | Rentabilité par projet (`powerbi/tableau-de-bord.pbix`) |
| Solution | « Gestion des temps » (`GestionDesTemps`), préfixe `tps` | Export non géré, versions 1.0.0.1 à 1.0.0.5 |

![Architecture](diagrammes/images/architecture.png)

Environnement : « Gestion des temps - Dev » (version d'évaluation, Europe). Organisation Dataverse : `org47c35f5c.crm4.dynamics.com`.

## 2. Dataverse

![Modèle de données](diagrammes/images/modele-donnees.png)

Le schéma détaillé des tables est dans [`dataverse/configuration/schema-tables.md`](../dataverse/configuration/schema-tables.md).

| Table | Nom logique | Rôle |
|---|---|---|
| Client | `tps_client` | Client facturé |
| Ressource | `tps_ressource` | Employé, taux horaire, coût horaire |
| Projet | `tps_projet` | Client, chef de projet, budget en heures, heures consommées (cumul), % du budget (calculé) |
| Tâche | `tps_tache` | Tâche d'un projet |
| Saisie de temps | `tps_saisietemps` | Ressource, projet, tâche, date, heures, statut, approbateur, date de décision, commentaire |

![Cycle de vie](diagrammes/images/etats-cycle-de-vie.png)

Choix du statut d'une saisie : Brouillon 932870000, Soumis 932870001, Approuvé 932870002, Rejeté 932870003, Facturé 932870004.

### Logique métier

Détail et tests dans [`dataverse/configuration/logique-metier.md`](../dataverse/configuration/logique-metier.md).

| Règle | Mise en œuvre | Application |
|---|---|---|
| RG01, RG02 | Bornes de `tps_heures` (0,25 à 12) | Serveur |
| RG05 | Règle métier de portée Entité : commentaire obligatoire si Rejeté | Serveur (testé, erreur 400) |
| RG03 | Règle métier de verrouillage hors Brouillon / Rejeté | Formulaires et application seulement (non appliquée par l'API, voir `docs/tests.md`) |
| RG06 | Colonne de cumul `tps_heuresconsommees` (saisies Approuvé et Facturé) | Serveur |

### Sécurité

Trois rôles : `TPS Employé` (ses saisies uniquement), `TPS Chef de projet` (toutes les saisies, ses projets, les tâches), `TPS Comptable` (données de base et facturation). Détail dans [`dataverse/configuration/securite-odata.md`](../dataverse/configuration/securite-odata.md).

### API Web OData

Racine : `https://org47c35f5c.crm4.dynamics.com/api/data/v9.2/`, authentification Microsoft Entra ID. Collections : `tps_clients`, `tps_ressources`, `tps_projets`, `tps_taches`, `tps_saisietempses`.

```
GET /api/data/v9.2/tps_projets?$select=tps_name,tps_budgetenheures,tps_heuresconsommees,tps_pourcentagebudget
GET /api/data/v9.2/tps_saisietempses?$filter=tps_statut eq 932870002 or tps_statut eq 932870004
```

## 3. Application Power Apps

Cinq écrans : Accueil, Mes saisies, Saisie, À valider (ou À facturer), Projets. Les formules, le mode démonstration et les limites sont dans [`powerapps/README.md`](../powerapps/README.md). L'application est incluse dans la solution (dossier `CanvasApps/`).

Points d'attention : la colonne Approbateur pointe vers l'utilisateur système et n'est pas renseignée par l'application ; les boutons Approuver et Rejeter modifient directement le statut.

## 4. Power Automate

Flux **Approbation des heures** (détail dans [`powerautomate/README.md`](../powerautomate/README.md)) :

1. Déclencheur Power Apps, entrée `SaisieId`.
2. Lecture de la saisie (Dataverse, « Obtenir une ligne par ID »).
3. Demande d'approbation « Approuver / Rejeter – Premier à répondre ».
4. Condition sur le résultat : Approuvé (statut + date de décision) ou Rejeté (statut + date + commentaire).
5. Notification par e-mail (connecteur Courrier).

![Séquence d'approbation](diagrammes/images/sequence-approbation.png)

Connexions : Microsoft Dataverse, Standard approvals, Courrier. Fichier exporté : `Workflows/Approbationdesheures-*.json` dans la solution.

## 5. Versions de la solution

Voir le tableau de [`dataverse/README.md`](../dataverse/README.md). Pour réimporter : Power Apps > Solutions > Importer la solution > `dataverse/solution/GestionDesTemps_1_0_0_5.zip`, puis vérifier les connexions du flux.

## 6. Limites connues

RG03 non appliquée côté API ; commentaire de rejet = résumé technique de la réponse ; flux sans branche d'échec ; relance hebdomadaire, alerte budget et document de facture non réalisés ; rôle Power BI « Employé » non testé (publication nécessaire).
