# Schéma réel des tables Dataverse

Noms logiques tels que créés dans la solution **Gestion des temps** (éditeur `tps`). Ils complètent le [modèle de données](../../docs/diagrammes/03-modele-donnees.md) : quand Dataverse a généré un nom différent du modèle, c'est le nom ci-dessous qui fait foi (API Web, Power Apps, Power Automate).

Toutes les tables : type **Standard**, propriété **Utilisateur ou équipe**.

## Client — `tps_client`

| Colonne | Nom logique | Type |
|---|---|---|
| Name (principale) | `tps_name` | Texte (850) |
| Email | `tps_email` | Texte — adresse e-mail |
| Téléphone | `tps_telephone` | Texte — numéro de téléphone |
| Adresse | `tps_adresse` | Texte |

## Ressource — `tps_ressource`

| Colonne | Nom logique | Type |
|---|---|---|
| Nom complet (principale) | `tps_name` | Texte (850) |
| Utilisateur | `tps_utilisateur` | Recherche → Utilisateur (`systemuser`) |
| Email | `tps_email` | Texte — adresse e-mail |
| Fonction | `tps_fonction` | Texte |
| Taux horaire facturé | `tps_tauxhorairefacture` | Devise (TND) |
| Coût horaire | `tps_couthoraire` | Devise (TND) |
| Actif | `tps_actif` | Oui/non (défaut : Oui) |

Les colonnes Devise ajoutent automatiquement `transactioncurrencyid`, `exchangerate` et les colonnes `*_base`.

## Projet — `tps_projet`

| Colonne | Nom logique | Type |
|---|---|---|
| Nom du projet (principale) | `tps_name` | Texte (850), obligatoire |
| Numéro | `tps_numero` | Numérotation automatique `PRJ-{SEQNUM:4}` (PRJ-0001) |
| Client | `tps_client` | Recherche → Client, obligatoire |
| Chef de projet | `tps_chefdeprojet` | Recherche → Ressource |
| Date de début | `tps_datededebut` | Date uniquement |
| Date de fin prévue | `tps_datedefinprevue` | Date uniquement |
| Budget en heures | `tps_budgetenheures` | Décimal |
| Statut du projet | `tps_statutduprojet` | Choix local : En cours (932870000, défaut), Suspendu (932870001), Clôturé (932870002) |

Le cumul des heures consommées et le pourcentage du budget sont ajoutés à l'étape « Logique métier » (Issue #6).

## Tâche — `tps_tache`

| Colonne | Nom logique | Type |
|---|---|---|
| Nom de la tâche (principale) | `tps_name` | Texte (850), obligatoire |
| Projet | `tps_projet` | Recherche → Projet, obligatoire |
| Heures prévues | `tps_heuresprevues` | Décimal |
| Facturable | `tps_facturable` | Oui/non (défaut : Oui) |
