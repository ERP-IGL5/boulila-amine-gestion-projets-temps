# Modèle de données (Dataverse)

![Modèle de données](images/modele-donnees.png)

Préfixe de l'éditeur : `tps`. Toutes les tables sont de type **Standard**, propriété **Utilisateur ou équipe** (indispensable pour filtrer les données par utilisateur avec les rôles de sécurité).

```mermaid
erDiagram
    tps_client ||--o{ tps_projet : "commande"
    tps_ressource ||--o{ tps_projet : "dirige (chef de projet)"
    tps_projet ||--o{ tps_tache : "contient"
    tps_projet ||--o{ tps_saisietemps : "reçoit"
    tps_tache ||--o{ tps_saisietemps : "détaille"
    tps_ressource ||--o{ tps_saisietemps : "déclare"
    systemuser ||--o| tps_ressource : "correspond à"
    systemuser ||--o{ tps_saisietemps : "approuve"

    tps_client {
        text tps_name "Nom (principal)"
        email tps_email "Email"
        phone tps_telephone "Téléphone"
        text tps_adresse "Adresse"
    }
    tps_ressource {
        text tps_name "Nom complet (principal)"
        lookup tps_utilisateur "Utilisateur Microsoft"
        email tps_email "Email"
        text tps_fonction "Fonction"
        currency tps_tauxvente "Taux horaire facturé"
        currency tps_tauxcout "Coût horaire"
        boolean tps_actif "Actif"
    }
    tps_projet {
        autonumber tps_numero "PRJ-0001"
        text tps_name "Nom du projet (principal)"
        lookup tps_client "Client"
        lookup tps_chefprojet "Chef de projet (Ressource)"
        date tps_datedebut "Date de début"
        date tps_datefin "Date de fin prévue"
        decimal tps_budgetheures "Budget en heures"
        rollup tps_heuresconsommees "Somme des heures Approuvées + Facturées"
        formula tps_pourcentagebudget "heuresconsommees / budgetheures x 100"
        choice tps_statutprojet "En cours, Suspendu, Clôturé"
    }
    tps_tache {
        text tps_name "Nom de la tâche (principal)"
        lookup tps_projet "Projet"
        decimal tps_heuresprevues "Heures prévues"
        boolean tps_facturable "Facturable par défaut"
    }
    tps_saisietemps {
        autonumber tps_numero "TPS-0001 (principal)"
        lookup tps_ressource "Ressource"
        lookup tps_projet "Projet"
        lookup tps_tache "Tâche"
        date tps_date "Date"
        decimal tps_heures "Heures (0,25 à 12)"
        text tps_description "Description"
        boolean tps_facturable "Facturable"
        choice tps_statut "Brouillon, Soumis, Approuvé, Rejeté, Facturé"
        lookup tps_approbateur "Approbateur (Utilisateur)"
        datetime tps_datedecision "Date de décision"
        text tps_commentaire "Commentaire de rejet"
        formula tps_montant "heures x taux horaire facturé"
    }
```

## Détail des colonnes particulières

| Table | Colonne | Type Dataverse | Règle |
|---|---|---|---|
| Projet | `tps_numero` | Numérotation automatique | Format `PRJ-{SEQNUM:4}` |
| Saisie de temps | `tps_numero` | Numérotation automatique | Format `TPS-{SEQNUM:4}`, colonne principale |
| Saisie de temps | `tps_statut` | Choix (local) | Brouillon (défaut), Soumis, Approuvé, Rejeté, Facturé |
| Saisie de temps | `tps_heures` | Nombre décimal (2 décimales) | Min 0,25, max 12 (RG01, RG02) |
| Saisie de temps | `tps_commentaire` | Texte (250) | Obligatoire si statut = Rejeté (RG05), par règle métier |
| Projet | `tps_heuresconsommees` | Cumul (rollup) | Somme de `tps_heures` des saisies liées au statut Approuvé ou Facturé |
| Projet | `tps_pourcentagebudget` | Formule | `tps_heuresconsommees / tps_budgetheures * 100` |
| Projet | `tps_statutprojet` | Choix (local) | En cours (défaut), Suspendu, Clôturé — pas de saisie si Clôturé (RG08) |
| Saisie de temps | `ownerid` | Propriétaire (standard) | Créateur de la saisie : sert au filtrage « mes saisies » (RG09) |

## Correspondance avec le modèle NAV d'origine

| Concept NAV | Équivalent dans ce modèle |
|---|---|
| Customer | `tps_client` |
| Resource | `tps_ressource` |
| Job / Job Task | `tps_projet` / `tps_tache` |
| Time Sheet Line / Job Journal Line | `tps_saisietemps` |
| No. Series | Colonnes de numérotation automatique |
| Job Ledger Entry (imputation) | Cumul `tps_heuresconsommees` sur les saisies approuvées |
