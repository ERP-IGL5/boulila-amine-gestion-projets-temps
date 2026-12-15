# dataverse

Back-end de la solution (remplace le dossier `nav/` de l'énoncé, voir le README principal).

- `solution/` : solution Power Platform exportée, qui contient tables, formulaires, vues, règles métier et rôles de sécurité
  - `GestionDesTemps_x_x_x_x.zip` : fichier à importer (Power Apps > Solutions > Importer la solution)
  - `GestionDesTemps/` : le contenu décompressé de la dernière version (XML lisible), pour suivre les changements dans Git
- `configuration/` : schéma des tables (`schema-tables.md`), données de test (`donnees-test.md`), logique métier avec ses tests (`logique-metier.md`), rôles de sécurité et requêtes OData (`securite-odata.md`)

L'export est **non géré** : la solution reste modifiable après import. La solution est exportée de nouveau à chaque étape importante.

| Version | Date | Contenu |
|---|---|---|
| 1.0.0.1 | 14/12/2026 | 5 tables (Client, Ressource, Projet, Tâche, Saisie de temps) |
| 1.0.0.2 | 14/12/2026 | Logique métier : bornes des heures, règles RG03 et RG05, cumul et pourcentage du budget, formulaires, vue Rentabilité projet |
| 1.0.0.3 | 14/12/2026 | Rôles de sécurité TPS Employé, TPS Chef de projet, TPS Comptable |
| 1.0.0.4 | 15/12/2026 | Application Canvas « Gestion des temps » (5 écrans) |
| 1.0.0.5 | 15/12/2026 | Flux Power Automate « Approbation des heures » (avec notification) |

## Objets personnalisés

![Modèle de données](../docs/diagrammes/images/modele-donnees.png)

| Objet | Type | Rôle |
|---|---|---|
| `tps_saisietemps` | Table | Saisie de temps (statut Brouillon → Soumis → Approuvé / Rejeté → Facturé) |
| `tps_projet` | Table | Projet : client, chef de projet, budget en heures |
| `tps_tache` | Table | Tâche d'un projet |
| `tps_ressource` | Table | Employé, prix horaire, utilisateur associé |
| `tps_client` | Table | Client facturé |
| Bornes de `tps_heures` | Logique | RG01 et RG02 : entre 0,25 et 12 heures |
| Règles métier | Logique | RG05 commentaire obligatoire si rejet (portée Entité), RG03 verrouillage hors Brouillon / Rejeté |
| Colonnes cumul / calculée | Logique | `tps_heuresconsommees` (cumul des heures Approuvées + Facturées), `tps_pourcentagebudget` |
| Vue « Rentabilité projet » | Report | Budget, heures consommées, % du budget par projet. Montants et marge dans Power BI |
| Rôles de sécurité | Sécurité | `TPS Employé` (ses saisies uniquement), `TPS Chef de projet` (toutes les saisies, ses projets, les tâches), `TPS Comptable` (données de base et facturation) |

## Correspondance avec les exigences NAV de l'énoncé

| Exigence NAV | Réalisation Dataverse |
|---|---|
| Au moins 3 objets personnalisés | 5 tables, formulaires, vues, règles métier |
| Séries de numéros | Colonnes à numérotation automatique (`TPS-0001`, `PRJ-0001`) |
| Codeunit (logique) | Règles métier, colonnes cumul / calculée, flux Power Automate |
| Rôles et permissions | Rôles de sécurité Dataverse (3 rôles TPS) |
| Web Services OData | API Web Dataverse (OData v4), native, requêtes testées ci-dessous |
| Report métier | Vue « Rentabilité projet » (Dataverse) et tableau de bord Power BI |

## API Web OData

Point d'entrée : `https://org47c35f5c.crm4.dynamics.com/api/data/v9.2/` (authentification Microsoft Entra ID).

Exemples testés le 14/12/2026 :

```
# Avancement des projets
GET /api/data/v9.2/tps_projets?$select=tps_name,tps_budgetenheures,tps_heuresconsommees,tps_pourcentagebudget

# Saisies approuvées (932870002) ou facturées (932870004), avec projet et ressource
GET /api/data/v9.2/tps_saisietempses?$select=tps_name,tps_date,tps_heures,tps_statut
    &$expand=tps_Projet($select=tps_name),tps_Ressource($select=tps_name)
    &$filter=tps_statut eq 932870002 or tps_statut eq 932870004
```

Le détail, avec les résultats, l'agrégation FetchXML et un exemple de création, est dans [`configuration/securite-odata.md`](configuration/securite-odata.md).
