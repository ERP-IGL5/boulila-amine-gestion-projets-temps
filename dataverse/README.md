# dataverse

Back-end de la solution (remplace le dossier `nav/` de l'énoncé, voir le README principal).

- `solution/` : solution Power Platform exportée, qui contient tables, formulaires, vues, règles métier et rôles de sécurité
  - `GestionDesTemps_x_x_x_x.zip` : fichier à importer (Power Apps > Solutions > Importer la solution)
  - `GestionDesTemps/` : le même contenu décompressé (XML lisible), pour suivre les changements dans Git
- `configuration/` : schéma des tables (`schema-tables.md`) et données de test (`donnees-test.md`)

L'export est **non géré** : la solution reste modifiable après import. La solution est exportée de nouveau à chaque étape importante.

| Version | Date | Contenu |
|---|---|---|
| 1.0.0.1 | 14/12/2026 | 5 tables (Client, Ressource, Projet, Tâche, Saisie de temps) |

## Objets personnalisés

| Objet | Type | Rôle |
|---|---|---|
| `tps_saisietemps` | Table | Saisie de temps (statut Brouillon → Soumis → Approuvé / Rejeté → Facturé) |
| `tps_projet` | Table | Projet : client, chef de projet, budget en heures |
| `tps_tache` | Table | Tâche d'un projet |
| `tps_ressource` | Table | Employé, prix horaire, utilisateur associé |
| `tps_client` | Table | Client facturé |
| Règles métier | Logique | Contrôles RG01, RG02, RG05 (heures, commentaire de rejet) |
| Colonnes calculées / cumul | Logique | Heures consommées et pourcentage du budget par projet |
| Rôles de sécurité | Sécurité | `TPS Employé`, `TPS Chef de projet`, `TPS Comptable` |
| Rapport « Rentabilité projet » | Report | Power BI (ou modèle Excel) |

## Correspondance avec les exigences NAV de l'énoncé

| Exigence NAV | Réalisation Dataverse |
|---|---|
| Au moins 3 objets personnalisés | 5 tables, formulaires, vues, règles métier |
| Séries de numéros | Colonnes à numérotation automatique (`TPS-0001`, `PRJ-0001`) |
| Codeunit (logique) | Règles métier et flux Power Automate |
| Rôles et permissions | Rôles de sécurité Dataverse |
| Web Services OData | API Web Dataverse (OData v4), native |
| Report métier | Rapport Rentabilité projet |
