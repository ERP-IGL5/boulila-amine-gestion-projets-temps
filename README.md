# Gestion de projets et des temps passés

> Projet individuel du module ERP (IGL5) : Dataverse, Power Apps, Power Automate et Power BI (Dataverse remplace Dynamics NAV, voir § 3).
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

![Cycle de vie d'une saisie](docs/diagrammes/images/etats-cycle-de-vie.png)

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

![Architecture de la solution](docs/diagrammes/images/architecture.png)

Trait plein : réalisé et testé. Pointillé : prévu (les boutons de l'application changent directement le statut ; le flux est déclenché séparément).

### Conception

Les six diagrammes de conception sont dans [`docs/diagrammes/`](docs/diagrammes/) (sources Mermaid, images PNG et SVG).

| Diagramme | Fichier |
|---|---|
| Cas d'utilisation (UML) | [01-cas-utilisation.md](docs/diagrammes/01-cas-utilisation.md) |
| Processus métier (BPMN) et cycle de vie | [02-processus-bpmn.md](docs/diagrammes/02-processus-bpmn.md) |
| Modèle de données | [03-modele-donnees.md](docs/diagrammes/03-modele-donnees.md) |
| Architecture | [04-architecture.md](docs/diagrammes/04-architecture.md) |
| Séquence d'approbation | [05-sequence.md](docs/diagrammes/05-sequence.md) |

**Cas d'utilisation**

![Cas d'utilisation](docs/diagrammes/images/uml-cas-utilisation.png)

**Processus métier (BPMN)**

![Processus métier](docs/diagrammes/images/bpmn-processus.png)

**Modèle de données**

![Modèle de données](docs/diagrammes/images/modele-donnees.png)

**Séquence d'approbation d'une saisie**

![Séquence d'approbation](docs/diagrammes/images/sequence-approbation.png)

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
Flux « Approbation des heures » avec notification du résultat par e-mail. La relance hebdomadaire et l'alerte budget ne sont pas réalisées (voir [`powerautomate/README.md`](powerautomate/README.md)).

### Power BI
Tableau de bord « Suivi des temps et rentabilité » connecté à Dataverse : heures validées, revenu, coût, marge, filtres par projet et par employé, rôle de sécurité « Employé ». Détail dans [`powerbi/README.md`](powerbi/README.md).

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

1. Disposer d'un environnement Power Platform avec Dataverse (environnement d'évaluation ou Power Apps Developer Plan).
2. Importer la solution `dataverse/solution/GestionDesTemps_1_0_0_5.zip` (**Power Apps > Solutions > Importer la solution**) : tables, règles métier, rôles de sécurité, application et flux.
3. Saisir les données de test décrites dans [`dataverse/configuration/donnees-test.md`](dataverse/configuration/donnees-test.md) (clients, ressources, projets, tâches, saisies).
4. Attribuer les rôles de sécurité `TPS Employé`, `TPS Chef de projet` et `TPS Comptable` aux utilisateurs de démonstration.
5. Ouvrir le flux « Approbation des heures », vérifier ses connexions (Microsoft Dataverse, Standard approvals, Courrier), puis l'activer. Renseigner l'approbateur (« Affecté à ») avec un compte de l'organisation.
6. Ouvrir l'application « Gestion des temps » dans Power Apps et la lancer.

## 7. Comptes de démonstration

Aucun compte utilisateur supplémentaire n'a été créé (pas de mot de passe dans ce dépôt). L'application fonctionne en **mode démonstration** : on choisit la ressource et le profil (Employé, Chef de projet, Comptable) sur l'écran d'accueil. Les ressources fictives sont Sami Trabelsi, Leila Ben Salah, Karim Jaziri, Nour Mejri, Youssef Haddad et Ines Gharbi.

| Profil | Rôle de sécurité | Usage |
|---|---|---|
| Employé | `TPS Employé` | Saisir et soumettre |
| Chef de projet | `TPS Chef de projet` | Approuver, rejeter |
| Comptable | `TPS Comptable` | Facturer |

## 8. Captures d'écran

Les captures (solution Dataverse, écrans de l'application, flux, approbations, Power BI) sont dans [`rapport/captures/`](rapport/captures/) et reprises dans le [rapport PDF](rapport/rapport-gestion-des-temps.pdf) (avec les [diagrammes de conception](docs/diagrammes/)). La [vidéo de démonstration](presentation/demo-gestion-des-temps.mp4) (environ 5 min 30) montre le circuit complet.

## Documentation

- [Cahier des charges](docs/cahier-des-charges.md) et [diagrammes](docs/diagrammes/)
- [Guide utilisateur](docs/guide-utilisateur.md)
- [Documentation technique](docs/documentation-technique.md)
- [Tests](docs/tests.md), [journal de bord](docs/journal-de-bord.md), [rapport](rapport/) et [présentation](presentation/)

## 9. Suivi du projet

Kanban GitHub Projects : **Suivi du projet - Gestion de projets et des temps passés**.

## 10. Ressources externes

- Documentation Microsoft Learn : Microsoft Dataverse (tables, colonnes de cumul et calculées, règles métier, rôles de sécurité).
- Documentation Microsoft Learn : applications Canvas Power Apps et connecteur Dataverse.
- Documentation Microsoft Learn : Power Automate, approbations (Standard approvals) et connecteur Courrier.
- API Web Dataverse (OData v4).
