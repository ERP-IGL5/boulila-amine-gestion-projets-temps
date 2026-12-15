# Gestion de projets et des temps passés

> Projet individuel du module ERP (IGL5) : Dataverse, Power Apps et Power Automate (Dataverse remplace Dynamics NAV, voir § 3).
> Auteur : Amine Boulila
> Données utilisées : **exclusivement fictives**.

## 1. Présentation

Une entreprise de services fictive, **NovaDev Studio** (agence de développement), facture ses clients au temps passé.
La solution couvre le cycle complet :

1. l'administrateur crée les clients, les projets, les tâches et les budgets en heures ;
2. l'employé saisit ses heures dans l'application mobile, puis les soumet ;
3. le chef de projet approuve ou rejette les heures (avec un commentaire) ;
4. les heures approuvées sont imputées au projet (cumul des heures consommées) ;
5. le comptable facture les heures approuvées et facturables ;
6. la direction suit la rentabilité (rapport Rentabilité projet et tableau de bord Power BI).

Cycle de vie d'une saisie de temps :

```
Brouillon ──soumettre──► Soumis ──approuver──► Approuvé ──facturer──► Facturé
    ▲                       │
    └──── corriger ◄── Rejeté ◄──rejeter──┘
```

## 2. Rôles

| Rôle | Rôle de sécurité Dataverse | Actions principales |
|---|---|---|
| Employé | `TPS Employé` | Saisir, modifier, supprimer et soumettre ses propres heures |
| Chef de projet | `TPS Chef de projet` | Approuver ou rejeter les heures de ses projets, suivre l'avancement |
| Comptable / Admin | `TPS Comptable` | Gérer clients et projets, facturer, consulter les états |

## 3. Architecture

### Choix technique : Dataverse à la place de Dynamics NAV

L'énoncé prévoit Dynamics NAV comme back-end. Ce projet utilise **Microsoft Dataverse**, la base de données métier de la Power Platform (celle sur laquelle reposent Dynamics 365 Sales, Customer Service et Project Operations). Ce choix a déjà été accepté par l'enseignant pour un autre projet du module.

Justification :
- **intégration native** avec Power Apps, Power Automate et Power BI, sans passerelle de données locale ni connecteur personnalisé ;
- **API OData v4 native** (API Web Dataverse), qui répond à l'exigence d'exposition par Web Services ;
- **sécurité par rôles** intégrée (rôles de sécurité, filtrage par propriétaire) ;
- pas d'installation locale, ce qui rend la solution reproductible par simple import de solution.

```
┌──────────────────┐   connecteur Dataverse   ┌──────────────────────────────┐
│ Power Apps       │◄────────────────────────►│ Dataverse                    │
│ (Canvas, 5 écr.) │                          │ Tables : Saisie de temps,    │
└────────┬─────────┘                          │ Projet, Tâche, Ressource,    │
         │ déclenche (Soumettre)              │ Client                       │
         ▼                                    │ Règles métier, rôles de      │
┌──────────────────┐   connecteur Dataverse   │ sécurité, API Web OData      │
│ Power Automate   │◄────────────────────────►│                              │
│ (approbation,    │                          └──────────────┬───────────────┘
│ notifications,   │── Outlook / Teams                       │
│ relances)        │                                         ▼
└──────────────────┘                          ┌──────────────────────────────┐
                                              │ Power BI : Rentabilité projet│
                                              └──────────────────────────────┘
```

Le schéma définitif sera placé dans `docs/diagrammes/`.

### Environnement Power Platform

| Élément | Valeur |
|---|---|
| Environnement | `Gestion des temps - Dev` (type Version d'évaluation, région Europe, Dataverse activé) |
| Langue / devise | Français / TND |
| Solution | `Gestion des temps` (nom `GestionDesTemps`) |
| Éditeur | `Amine Boulila` — préfixe `tps` |

Les environnements « Développeur » ne peuvent pas être créés dans le compte de l'école : un environnement d'évaluation (30 jours, prolongeable) est utilisé. La solution est exportée régulièrement dans `dataverse/solution/` pour ne rien perdre à son expiration.

## 4. Contenu technique

### Dataverse
- Tables personnalisées : Saisie de temps, Projet, Tâche, Ressource, Client (voir [`dataverse/README.md`](dataverse/README.md)).
- Numérotation automatique (`PRJ-0001`, `TPS-0001`), règles métier, colonnes de cumul (heures consommées / budget).
- Rôles de sécurité : `TPS Employé`, `TPS Chef de projet`, `TPS Comptable`.
- Rapport métier « Rentabilité projet ».

### Power Apps
Application Canvas de 5 écrans : Accueil (selon le profil), Mes saisies, Saisie / modification, À valider (ou À facturer), Projets. Détail des écrans, des formules et du mode démo dans [`powerapps/README.md`](powerapps/README.md).

### Power Automate
Approbation des heures, notification du résultat, relance hebdomadaire, alerte budget (voir [`powerautomate/README.md`](powerautomate/README.md)).

## 5. Structure du dépôt

```
├── README.md
├── docs/           cahier des charges, diagrammes, guides
├── dataverse/      solution Dataverse exportée et configuration (remplace nav/)
├── powerapps/      application exportée et captures
├── powerautomate/  flux exportés et captures
├── powerbi/        tableau de bord (bonus)
├── rapport/        rapport PDF
└── presentation/   support de soutenance et vidéo
```

## 6. Installation et import

_À compléter au fil du projet._

1. Disposer d'un environnement Power Platform avec Dataverse (par exemple le Power Apps Developer Plan).
2. Importer la solution `dataverse/solution/*.zip` (**Solutions > Importer**) : tables, application et flux.
3. Charger les données de test de `dataverse/configuration/`.
4. Attribuer les rôles de sécurité aux utilisateurs de démonstration.
5. Activer les flux Power Automate et vérifier leurs connexions (Dataverse, Outlook / Teams).

## 7. Comptes de démonstration

_À compléter. Comptes fictifs uniquement, sans mot de passe dans ce dépôt._

| Utilisateur | Rôle |
|---|---|
| `EMP01` | Employé |
| `CDP01` | Chef de projet |
| `CPT01` | Comptable |

## 8. Captures d'écran

_À ajouter._

## 9. Suivi du projet

Kanban GitHub Projects : **Suivi du projet - Gestion de projets et des temps passés**.

## 10. Ressources externes

_Citer ici les tutoriels et documentations utilisés._
