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
